import { site } from "@/data/site";

/**
 * Contact form handler.
 *
 * Env vars (set in Vercel > Project > Settings > Environment Variables):
 *   RESEND_API_KEY        - from resend.com (free tier). Required to send email.
 *   CONTACT_FROM_EMAIL    - verified sender, e.g. "Attuned Films <website@attunedfilms.com.au>"
 *   CONTACT_TO_EMAIL      - optional, defaults to site.email
 *   TURNSTILE_SECRET_KEY  - optional, Cloudflare Turnstile secret (pairs with NEXT_PUBLIC_TURNSTILE_SITE_KEY)
 *
 * Without RESEND_API_KEY (e.g. local dev) the enquiry is logged to the terminal instead.
 */

type Body = Record<string, unknown>;

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Spam checks: honeypot filled or form submitted inhumanly fast -> pretend success
  const elapsed = typeof body.elapsedMs === "number" ? body.elapsedMs : 0;
  if (str(body.website, 200) || elapsed < 3000) {
    return Response.json({ ok: true });
  }

  const name = str(body.name, 120);
  const email = str(body.email, 200);
  const company = str(body.company, 160);
  const projectType = str(body.projectType, 80);
  const message = str(body.message, 5000);

  if (!name || !EMAIL_RE.test(email) || message.length < 10) {
    return Response.json({ error: "Please add your name, a valid email and a short message." }, { status: 422 });
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const token = str(body["cf-turnstile-response"], 4096);
    const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret: turnstileSecret, response: token }),
    }).then((r) => r.json() as Promise<{ success: boolean }>).catch(() => ({ success: false }));
    if (!verify.success) {
      return Response.json({ error: "Spam check failed. Please try again." }, { status: 400 });
    }
  }

  const to = process.env.CONTACT_TO_EMAIL || site.email;
  const subject = `New enquiry: ${name}${company ? ` (${company})` : ""}`;
  const rows: Array<[string, string]> = [
    ["Name", name],
    ["Email", email],
    ["Company", company || "-"],
    ["Project type", projectType || "-"],
  ];
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${message}`;
  const html = `<table>${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escapeHtml(v)}</td></tr>`).join("")}</table><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.log(`[contact] RESEND_API_KEY not set, enquiry not emailed.\nTo: ${to}\nSubject: ${subject}\n${text}`);
    return Response.json({ ok: true, delivered: false });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Attuned Films Website <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject,
      text,
      html,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text());
    return Response.json(
      { error: `Couldn't send right now. Please email ${site.email} directly.` },
      { status: 502 },
    );
  }
  return Response.json({ ok: true, delivered: true });
}

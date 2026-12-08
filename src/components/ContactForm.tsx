"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type Status = { state: "idle" | "sending" | "sent" | "error"; message?: string };

/**
 * Lead form -> POST /api/contact -> email to Declan.
 * Spam protection: hidden honeypot field, minimum fill time, server-side
 * validation, and Cloudflare Turnstile when NEXT_PUBLIC_TURNSTILE_SITE_KEY is set.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ state: "sending" });
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, elapsedMs: Date.now() - startedAt.current }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error ?? "Something went wrong.");
      setStatus({ state: "sent" });
      form.reset();
    } catch (err) {
      setStatus({ state: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  if (status.state === "sent") {
    return (
      <div className="border border-line p-8" role="status">
        <p className="font-display text-4xl tracking-wide">Thanks, message sent.</p>
        <p className="mt-2 text-sm text-muted">Declan will get back to you soon.</p>
      </div>
    );
  }

  const field =
    "w-full border-b border-line bg-transparent py-3 text-paper placeholder:text-muted/60 focus:border-accent focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate={false}>
      {TURNSTILE_SITE_KEY && (
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
      )}

      {/* Honeypot: hidden from people, bots fill it in */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <label className="block">
          <span className="text-xs uppercase tracking-[0.2em] text-muted">Name *</span>
          <input name="name" required maxLength={120} autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="text-xs uppercase tracking-[0.2em] text-muted">Email *</span>
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
        </label>
        <label className="block">
          <span className="text-xs uppercase tracking-[0.2em] text-muted">Company / Brand</span>
          <input name="company" maxLength={160} autoComplete="organization" className={field} />
        </label>
        <label className="block">
          <span className="text-xs uppercase tracking-[0.2em] text-muted">Project type</span>
          <select name="projectType" className={`${field} [&>option]:bg-ink`} defaultValue="">
            <option value="">Choose one</option>
            <option>Adventure / Outdoor Documentary</option>
            <option>Lifestyle Brand Content</option>
            <option>Impact Film</option>
            <option>Event Coverage</option>
            <option>Other</option>
          </select>
        </label>
      </div>

      <label className="block">
        <span className="text-xs uppercase tracking-[0.2em] text-muted">Tell us about the project *</span>
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={6}
          placeholder="Timeline, locations, deliverables, budget range..."
          className={`${field} resize-y`}
        />
      </label>

      {TURNSTILE_SITE_KEY && <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="dark" />}

      <div className="flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={status.state === "sending"}
          className="border border-paper px-8 py-3 text-xs uppercase tracking-[0.25em] transition hover:bg-paper hover:text-ink disabled:opacity-50"
        >
          {status.state === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        {status.state === "error" && (
          <p className="text-sm text-red-400" role="alert">{status.message}</p>
        )}
      </div>
    </form>
  );
}

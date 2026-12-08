import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { faqs } from "@/data/faq";
import { services } from "@/data/services";
import { faqGraph } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Services: Cinematography, Editing & Video Production in Sydney",
  description:
    "Cinematography, pre-production, editing and videography from Sydney-based Attuned Films. Brand campaigns, documentaries, social content and event coverage.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-[1500px] px-5 pb-24 pt-32 md:px-10">
      <JsonLd data={faqGraph()} />
      <h1 className="font-display text-7xl tracking-wide md:text-9xl">Services</h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-paper/80">
        Producing high quality films and video content for a diverse range of clients within Australia and worldwide.
        Book the whole production, or just the part you need.
      </p>

      <ul className="mt-14 grid gap-px bg-line md:grid-cols-2">
        {services.map((s, i) => (
          <li key={s.title} className="bg-ink p-8">
            <span className="text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
            <h2 className="mt-2 font-display text-5xl tracking-wide">{s.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-paper/80">{s.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {s.includes.map((x) => (
                <li key={x} className="border border-line px-3 py-1 text-[11px] uppercase tracking-widest text-muted">{x}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <section className="mt-24" aria-labelledby="faq">
        <h2 id="faq" className="font-display text-6xl tracking-wide">Questions</h2>
        <div className="mt-8 divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base md:text-lg">
                {f.question}
                <span className="text-2xl text-muted transition group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-paper/80">{f.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-20 text-center">
        <Link href="/contact" className="inline-block border border-paper px-10 py-4 text-xs uppercase tracking-[0.25em] transition hover:bg-paper hover:text-ink">
          Get a quote
        </Link>
      </div>
    </div>
  );
}

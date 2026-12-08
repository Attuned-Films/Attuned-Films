import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact: Book a Shoot in Sydney",
  description: `Get in touch with Attuned Films about your next film or campaign. Email ${site.email} or call ${site.phoneDisplay}. Based in Sydney, Australia.`,
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1500px] px-5 pb-24 pt-32 md:px-10">
      <div className="grid gap-16 md:grid-cols-[2fr_3fr]">
        <div>
          <h1 className="font-display text-7xl leading-[0.9] tracking-wide md:text-9xl">Feel like collaborating?</h1>
          <p className="mt-4 text-sm text-paper/80">Contact us using the form or the details below.</p>
          <ul className="mt-10 space-y-6 text-sm">
            <li>
              <span className="block text-xs uppercase tracking-[0.2em] text-muted">Email</span>
              <a href={`mailto:${site.email}`} className="text-lg italic underline-offset-4 hover:underline">{site.email}</a>
            </li>
            <li>
              <span className="block text-xs uppercase tracking-[0.2em] text-muted">Phone</span>
              <a href={`tel:${site.phoneE164}`} className="text-lg hover:underline">{site.phoneDisplay}</a>
            </li>
            <li>
              <span className="block text-xs uppercase tracking-[0.2em] text-muted">Based out of</span>
              <span className="text-lg">{site.location.display}</span>
            </li>
          </ul>
        </div>
        <div className="md:pt-6">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}

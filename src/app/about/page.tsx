import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About Declan Harding: Director of Photography, Sydney",
  description:
    "Attuned Films Pty Ltd is a Sydney video production studio founded by award-winning Director of Photography and Creative Director Declan Harding.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", images: [{ url: site.founder.image, alt: site.founder.name }] },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1500px] px-5 pb-24 pt-32 md:px-10">
      <div className="grid gap-12 md:grid-cols-[2fr_3fr] md:gap-20">
        <div className="relative aspect-[2/3] overflow-hidden">
          <Image src={site.founder.image} alt="Declan Harding with a cinema camera rig" fill priority sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
        </div>

        <div className="md:pt-10">
          <p className="text-xs uppercase tracking-[0.3em] text-muted">Award winning</p>
          <h1 className="mt-2 font-display text-8xl leading-[0.85] tracking-wide md:text-[10rem]">Declan<br />Harding</h1>
          <p className="mt-4 font-medium">{site.founder.jobTitle}</p>

          <div className="mt-8 max-w-xl space-y-4 text-sm leading-relaxed text-paper/85 md:text-base">
            <p>
              With over {site.founder.yearsExperience} years of experience in the industry, Declan brings a unique energy to the film making process.
            </p>
            <p>
              Attuned Films was founded on creativity and professionalism, with the goal of producing high quality video content.
              With a focus on a client-collaboration approach to video production, Declan is passionate about working closely with the
              client from pre to post-production.
            </p>
            <p>
              Recent work includes <Link href="/work/chaortic" className="underline underline-offset-4 hover:text-accent">Chaortic</Link>,
              winner of Best Experimental Film at the Byron Bay International Film Festival 2026, the feature documentary{" "}
              <Link href="/work/the-plastic-country" className="underline underline-offset-4 hover:text-accent">The Plastic Country</Link>, and
              campaigns for ACCIONA, Fatboy Bikes and the TCS Sydney Marathon.
            </p>
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-2 gap-6 border-t border-line pt-8 text-sm">
            <div><dt className="text-xs uppercase tracking-[0.2em] text-muted">Studio</dt><dd className="mt-1">{site.legalName}</dd></div>
            <div><dt className="text-xs uppercase tracking-[0.2em] text-muted">Based</dt><dd className="mt-1">{site.location.locality}, {site.location.region}</dd></div>
            <div><dt className="text-xs uppercase tracking-[0.2em] text-muted">Projects</dt><dd className="mt-1">{projects.length}+ featured</dd></div>
            <div><dt className="text-xs uppercase tracking-[0.2em] text-muted">Works</dt><dd className="mt-1">Australia & worldwide</dd></div>
          </dl>

          <Link href="/contact" className="mt-10 inline-block border border-paper px-8 py-3 text-xs uppercase tracking-[0.25em] transition hover:bg-paper hover:text-ink">
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}

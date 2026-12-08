import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { JsonLd } from "@/components/JsonLd";
import { YouTubeFacade } from "@/components/YouTubeFacade";
import { getProject, projectCover, projectImage, projects, verticals } from "@/data/projects";
import { projectGraph } from "@/lib/schema";

/**
 * CASE STUDY TEMPLATE
 * Every /work/<slug> page is built from one entry in src/data/projects.ts.
 * Sections only render when their field is filled in.
 */

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const url = `/work/${p.slug}`;
  return {
    title: `${p.title}: ${p.projectName}`,
    description: p.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: p.title,
      description: p.summary,
      images: [{ url: projectCover(p.slug), alt: p.title }],
    },
  };
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-4 border-t border-line py-10 md:grid-cols-[200px_1fr] md:gap-10">
      <h2 className="text-xs uppercase tracking-[0.3em] text-muted">{label}</h2>
      <div className="space-y-4 text-sm leading-relaxed text-paper/90 md:text-base">{children}</div>
    </div>
  );
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const index = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article>
      <JsonLd data={projectGraph(p)} />

      {/* Header */}
      <header className="relative flex min-h-[70svh] items-end overflow-hidden">
        <Image src={projectCover(p.slug)} alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-black/40" />
        <div className="relative mx-auto w-full max-w-[1500px] px-5 pb-12 md:px-10">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs uppercase tracking-[0.2em] text-paper/70">
            <Link href="/work" className="hover:text-paper">Work</Link> <span aria-hidden>/</span> {p.title}
          </nav>
          <p className="text-xs uppercase tracking-[0.3em] text-paper/80">{p.type} · {p.year}</p>
          <h1 className="mt-2 font-display text-7xl leading-[0.9] tracking-wide md:text-[9rem]">{p.title}</h1>
          <p className="mt-3 max-w-2xl text-sm text-paper/80 md:text-base">{p.projectName}</p>
          {p.award && (
            <p className="mt-6 inline-block border border-accent/70 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-accent">
              🏆 {p.award}
            </p>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        {p.heroVideo && (
          <div className="py-12">
            <YouTubeFacade {...p.heroVideo} />
          </div>
        )}

        {/* Quick facts */}
        <dl className="grid grid-cols-2 gap-6 border-t border-line py-8 text-sm md:grid-cols-4">
          <div><dt className="text-xs uppercase tracking-[0.2em] text-muted">Client</dt><dd className="mt-1">{p.client}</dd></div>
          <div><dt className="text-xs uppercase tracking-[0.2em] text-muted">Project</dt><dd className="mt-1">{p.projectName}</dd></div>
          <div><dt className="text-xs uppercase tracking-[0.2em] text-muted">Year</dt><dd className="mt-1">{p.year}</dd></div>
          <div><dt className="text-xs uppercase tracking-[0.2em] text-muted">Category</dt><dd className="mt-1">{p.verticals.map((v) => verticals[v].title).join(", ")}</dd></div>
        </dl>

        {p.synopsis && <Section label="Synopsis">{p.synopsis.map((t) => <p key={t}>{t}</p>)}</Section>}
        {p.scope && <Section label="Scope">{p.scope.map((t) => <p key={t}>{t}</p>)}</Section>}
        {p.deliverables && (
          <Section label="Deliverables">
            <ul className="list-inside list-['—_'] space-y-1">{p.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
          </Section>
        )}
        {p.timeline && (
          <Section label="Timeline">
            <dl className="grid gap-3 sm:grid-cols-2">
              {p.timeline.map((t) => (
                <div key={t.label}><dt className="text-xs uppercase tracking-[0.2em] text-muted">{t.label}</dt><dd>{t.value}</dd></div>
              ))}
            </dl>
          </Section>
        )}
        {p.approach && <Section label="Gear & approach">{p.approach.map((t) => <p key={t}>{t}</p>)}</Section>}
        {p.credits && (
          <Section label="Credits">
            <dl className="space-y-1">
              {p.credits.map((c) => (
                <div key={c.role + c.name} className="flex flex-wrap gap-x-4"><dt className="text-muted">{c.role}</dt><dd>{c.name}</dd></div>
              ))}
            </dl>
          </Section>
        )}
        {p.links && (
          <Section label="Find out more">
            {p.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="block underline underline-offset-4 hover:text-accent">{l.label} ↗</a>
            ))}
          </Section>
        )}

        {p.moreVideos && p.moreVideos.length > 0 && (
          <section className="border-t border-line py-12">
            <h2 className="mb-6 text-xs uppercase tracking-[0.3em] text-muted">More from this project</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {p.moreVideos.map((v) => <YouTubeFacade key={v.youtubeId} {...v} />)}
            </div>
          </section>
        )}

        {p.gallery && p.gallery.length > 0 && (
          <section className="border-t border-line py-12">
            <h2 className="mb-6 text-xs uppercase tracking-[0.3em] text-muted">Stills</h2>
            <Gallery images={p.gallery.map((f) => projectImage(p.slug, f))} alt={p.title} />
          </section>
        )}
      </div>

      {/* Next project */}
      <Link href={`/work/${next.slug}`} className="group relative block h-[50svh] overflow-hidden border-t border-line">
        <Image src={projectCover(next.slug)} alt="" fill sizes="100vw" className="object-cover opacity-50 transition duration-700 group-hover:scale-105 group-hover:opacity-70" />
        <span className="relative flex h-full flex-col items-center justify-center text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-paper/80">Next project</span>
          <span className="mt-2 font-display text-6xl tracking-wide md:text-9xl">{next.title}</span>
        </span>
      </Link>
    </article>
  );
}

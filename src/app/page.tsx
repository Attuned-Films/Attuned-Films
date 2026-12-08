import Image from "next/image";
import Link from "next/link";
import { LogoStrip } from "@/components/LogoStrip";
import { YouTubeFacade } from "@/components/YouTubeFacade";
import { featuredProjects, projectCover, projectsByVertical, verticals, type Vertical } from "@/data/projects";
import { services } from "@/data/services";
import { site } from "@/data/site";

export default function HomePage() {
  const featured = featuredProjects();
  const chaortic = featured.find((p) => p.slug === "chaortic");

  return (
    <>
      {/* HERO: still image (not video), so LCP stays fast */}
      <section className="relative flex min-h-[92svh] items-end overflow-hidden">
        <Image
          src="/images/brand/hero-still.jpg"
          alt="Still from an Attuned Films production"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-black/40" />
        <div className="relative mx-auto w-full max-w-[1500px] px-5 pb-14 md:px-10 md:pb-20">
          <h1 className="font-display text-[15vw] leading-[0.85] tracking-wide md:text-[10vw]">
            Attuned<br />Films
          </h1>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <p className="max-w-md text-sm uppercase tracking-[0.2em] text-paper/80">
              {site.tagline}. {site.location.display}.
            </p>
            <Link href="/work" className="border border-paper px-8 py-3 text-xs uppercase tracking-[0.25em] transition hover:bg-paper hover:text-ink">
              Past projects
            </Link>
          </div>
        </div>
      </section>

      {/* TRUSTED BY */}
      <section className="border-y border-line bg-black py-8" aria-labelledby="trusted">
        <h2 id="trusted" className="mb-2 text-center text-xs uppercase tracking-[0.3em] text-muted">Trusted by</h2>
        <LogoStrip />
      </section>

      {/* LATEST SHORT FILM (fixed embed: click-to-load facade) */}
      {chaortic?.heroVideo && (
        <section className="mx-auto max-w-[1500px] px-5 py-20 md:px-10 md:py-28">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted">Latest short film</p>
              <h2 className="relative mt-3 h-12 w-72 md:h-16 md:w-96">
                <Image src="/images/brand/chaortic-title.png" alt="Chaortic" fill sizes="384px" className="object-contain object-left" />
              </h2>
            </div>
            <p className="border border-accent/60 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-accent">
              {chaortic.award}
            </p>
          </div>
          <YouTubeFacade youtubeId={chaortic.heroVideo.youtubeId} title={chaortic.heroVideo.title} poster={projectCover("chaortic")} />
          <p className="mt-8 max-w-3xl text-sm italic leading-relaxed text-paper/80">
            An award-winning underground surf film. Winning Best Experimental Film at Byron Bay Film Festival 2026,
            Chaortic challenges perceptions as it navigates the protagonist&apos;s battle between the dualities of life:
            Chaos vs Order, Masculine vs Feminine, Light vs Dark…
          </p>
          <Link href="/work/chaortic" className="mt-6 inline-block text-xs uppercase tracking-[0.25em] underline underline-offset-8 hover:text-accent">
            View case study →
          </Link>
        </section>
      )}

      {/* VERTICALS */}
      <section className="border-t border-line" aria-labelledby="what-we-make">
        <div className="mx-auto max-w-[1500px] px-5 py-20 md:px-10">
          <h2 id="what-we-make" className="font-display text-6xl tracking-wide md:text-8xl">What we make</h2>
          <div className="mt-12 grid gap-px bg-line md:grid-cols-3">
            {(Object.keys(verticals) as Vertical[]).map((key) => {
              const lead = projectsByVertical(key)[0];
              return (
                <article key={key} className="group relative bg-ink">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={projectCover(lead.slug)} alt={lead.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-3xl tracking-wide">{verticals[key].title}</h3>
                    <p className="mt-2 text-sm text-muted">{verticals[key].blurb}</p>
                    <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs uppercase tracking-widest">
                      {projectsByVertical(key).slice(0, 4).map((p) => (
                        <li key={p.slug}>
                          <Link href={`/work/${p.slug}`} className="hover:text-accent">{p.title}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="border-t border-line" aria-labelledby="selected">
        <div className="mx-auto max-w-[1500px] px-5 py-20 md:px-10">
          <div className="flex items-end justify-between">
            <h2 id="selected" className="font-display text-6xl tracking-wide md:text-8xl">Selected work</h2>
            <Link href="/work" className="text-xs uppercase tracking-[0.25em] hover:text-accent">All projects →</Link>
          </div>
          <ul className="mt-10 grid gap-2 md:grid-cols-2">
            {featured.map((p) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}`} className="group relative block aspect-video overflow-hidden">
                  <Image src={projectCover(p.slug)} alt={p.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <span className="absolute bottom-4 left-5">
                    <span className="block text-[11px] uppercase tracking-[0.2em] text-paper/70">{p.type} · {p.year}</span>
                    <span className="font-display text-4xl tracking-wide md:text-5xl">{p.title}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SERVICES + ABOUT TEASER */}
      <section className="border-t border-line">
        <div className="mx-auto grid max-w-[1500px] gap-16 px-5 py-20 md:grid-cols-2 md:px-10">
          <div>
            <h2 className="text-xs uppercase tracking-[0.3em] text-muted">Services</h2>
            <ul className="mt-6 space-y-2">
              {services.map((s) => (
                <li key={s.title} className="font-display text-5xl tracking-wide">{s.title}</li>
              ))}
            </ul>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-paper/80">
              Producing high quality films and video content for a diverse range of clients within Australia and
              worldwide. Attuned Films was founded on creativity and professionalism, with a client-collaboration
              approach from pre to post-production.
            </p>
            <Link href="/services" className="mt-6 inline-block text-xs uppercase tracking-[0.25em] underline underline-offset-8 hover:text-accent">
              Services & FAQ →
            </Link>
          </div>
          <div className="grid grid-cols-[2fr_3fr] items-end gap-6">
            <div className="relative aspect-[2/3] overflow-hidden">
              <Image src="/images/about/declan-02.jpg" alt="Declan Harding filming on location" fill sizes="(min-width: 768px) 20vw, 40vw" className="object-cover" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted">Award winning</p>
              <h2 className="mt-2 font-display text-6xl leading-none tracking-wide">Declan<br />Harding</h2>
              <p className="mt-3 text-sm font-medium">{site.founder.jobTitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-paper/80">
                With over {site.founder.yearsExperience} years of experience in the industry, Declan brings a unique energy to the film making process.
              </p>
              <Link href="/about" className="mt-6 inline-block text-xs uppercase tracking-[0.25em] underline underline-offset-8 hover:text-accent">
                About →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-[1500px] px-5 py-24 text-center md:px-10">
          <p className="font-display text-6xl tracking-wide md:text-9xl">Feel like collaborating?</p>
          <Link href="/contact" className="mt-8 inline-block border border-paper px-10 py-4 text-xs uppercase tracking-[0.25em] transition hover:bg-paper hover:text-ink">
            Start a project
          </Link>
        </div>
      </section>
    </>
  );
}

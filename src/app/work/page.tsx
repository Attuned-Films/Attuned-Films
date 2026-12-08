import type { Metadata } from "next";
import { ProjectHoverList } from "@/components/ProjectHoverList";
import { projectCover, projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work: Films, Campaigns & Case Studies",
  description:
    "Projects by Attuned Films: the award-winning surf film Chaortic, The Plastic Country documentary, and campaigns for ACCIONA, Fatboy Bikes and TCS Sydney Marathon.",
  alternates: { canonical: "/work" },
  openGraph: { url: "/work" },
};

export default function WorkPage() {
  const items = projects.map((p) => ({
    slug: p.slug,
    title: p.title,
    meta: `${p.type} · ${p.year}`,
    cover: projectCover(p.slug),
  }));

  return (
    <section className="relative mx-auto min-h-dvh max-w-[1500px] px-5 pb-24 pt-32 md:px-10">
      <h1 className="relative z-10 mb-10 text-xs uppercase tracking-[0.3em] text-muted">Projects</h1>
      <ProjectHoverList items={items} />
    </section>
  );
}

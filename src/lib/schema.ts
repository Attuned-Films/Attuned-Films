import { faqs } from "@/data/faq";
import { projectCover, type Project, type Video } from "@/data/projects";
import { services } from "@/data/services";
import { site } from "@/data/site";

/** Structured data (schema.org). All nodes link up via @id into one graph. */
export const ids = {
  org: `${site.url}/#organization`,
  person: `${site.url}/#declan-harding`,
  website: `${site.url}/#website`,
};

export const abs = (path: string) => (path.startsWith("http") ? path : `${site.url}${path}`);

export function organizationGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["ProfessionalService", "Organization"],
        "@id": ids.org,
        name: site.name,
        legalName: site.legalName,
        url: site.url,
        logo: abs("/images/brand/attuned-films-wordmark.png"),
        image: abs("/images/brand/hero-still.jpg"),
        description: site.description,
        email: site.email,
        telephone: site.phoneE164,
        address: {
          "@type": "PostalAddress",
          addressLocality: site.location.locality,
          addressRegion: site.location.region,
          addressCountry: site.location.country,
        },
        areaServed: site.areaServed.map((name) => ({ "@type": "Place", name })),
        founder: { "@id": ids.person },
        sameAs: Object.values(site.socials),
        knowsAbout: ["Cinematography", "Video production", "Documentary film", "Surf film", "Brand content"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Video production services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.description },
          })),
        },
      },
      {
        "@type": "Person",
        "@id": ids.person,
        name: site.founder.name,
        jobTitle: site.founder.jobTitle,
        image: abs(site.founder.image),
        worksFor: { "@id": ids.org },
        homeLocation: { "@type": "Place", name: site.location.display },
        award: "Best Experimental Film, Byron Bay International Film Festival 2026",
        sameAs: [site.socials.linkedin],
      },
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: site.url,
        name: site.name,
        publisher: { "@id": ids.org },
        inLanguage: "en-AU",
      },
    ],
  };
}

export function videoNode(video: Video, project: Project) {
  return {
    "@type": "VideoObject",
    "@id": `${abs(`/work/${project.slug}`)}#video-${video.youtubeId}`,
    name: video.title,
    description: project.summary,
    thumbnailUrl: [`https://i.ytimg.com/vi/${video.youtubeId}/maxresdefault.jpg`, abs(projectCover(project.slug))],
    embedUrl: `https://www.youtube-nocookie.com/embed/${video.youtubeId}`,
    contentUrl: `https://www.youtube.com/watch?v=${video.youtubeId}`,
    ...(video.uploadDate && { uploadDate: video.uploadDate }),
    ...(video.duration && { duration: video.duration }),
    creator: { "@id": ids.org },
    director: { "@id": ids.person },
  };
}

export function projectGraph(project: Project) {
  const url = abs(`/work/${project.slug}`);
  const videos = [project.heroVideo, ...(project.moreVideos ?? [])].filter(Boolean) as Video[];
  // Google requires uploadDate on VideoObject; only publish videos that have it.
  const dated = videos.filter((v) => v.uploadDate);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name: project.title,
        alternativeHeadline: project.projectName,
        abstract: project.summary,
        url,
        image: abs(projectCover(project.slug)),
        dateCreated: String(project.year),
        genre: project.type,
        creator: { "@id": ids.org },
        contributor: { "@id": ids.person },
        ...(project.award && { award: project.award }),
        ...(dated.length && { video: dated.map((v) => ({ "@id": `${url}#video-${v.youtubeId}` })) }),
      },
      ...dated.map((v) => videoNode(v, project)),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Work", item: abs("/work") },
          { "@type": "ListItem", position: 2, name: project.title, item: url },
        ],
      },
    ],
  };
}

export function faqGraph() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

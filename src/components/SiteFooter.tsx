import Link from "next/link";
import { nav, site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-line bg-ink">
      <div className="mx-auto grid max-w-[1500px] gap-10 px-5 py-14 md:grid-cols-3 md:px-10">
        <div>
          <p className="font-display text-4xl tracking-wide">Keen to connect?</p>
          <a href={`mailto:${site.email}`} className="mt-2 block text-sm italic underline-offset-4 hover:underline">
            {site.email}
          </a>
          <a href={`tel:${site.phoneE164}`} className="mt-1 block text-sm text-muted hover:text-paper">
            {site.phoneDisplay}
          </a>
        </div>
        <div className="text-sm text-muted">
          <p>{site.legalName}</p>
          <p>Based out of {site.location.display}</p>
          <ul className="mt-4 flex gap-5">
            <li><a href={site.socials.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-paper">YouTube</a></li>
            <li><a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-paper">Instagram</a></li>
            <li><a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-paper">LinkedIn</a></li>
          </ul>
        </div>
        <nav aria-label="Footer" className="md:text-right">
          <ul className="space-y-1 text-xs uppercase tracking-[0.2em]">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-accent">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

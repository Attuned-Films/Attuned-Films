"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type HoverItem = {
  slug: string;
  title: string;
  meta: string;
  cover: string;
};

/**
 * /work project list. Hovering (or focusing) a title fades its cover image in
 * full-screen behind the list, like the original Squarespace site.
 * On touch screens each row shows its own thumbnail instead.
 */
export function ProjectHoverList({ items }: { items: HoverItem[] }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="relative">
      {/* Full-bleed background previews (desktop / mouse only) */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-0 hidden md:block">
        {items.map((item) => (
          <div
            key={item.slug}
            className={`absolute inset-0 transition-opacity duration-500 ease-out ${
              active === item.slug ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image src={item.cover} alt="" fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-black/45" />
          </div>
        ))}
      </div>

      <ul className="relative z-10" onMouseLeave={() => setActive(null)}>
        {items.map((item, i) => (
          <li key={item.slug} className="border-b border-line/70 first:border-t">
            <Link
              href={`/work/${item.slug}`}
              onMouseEnter={() => setActive(item.slug)}
              onFocus={() => setActive(item.slug)}
              onBlur={() => setActive(null)}
              className={`group flex items-center gap-4 py-4 transition-opacity duration-300 md:py-3 ${
                active && active !== item.slug ? "md:opacity-30" : "opacity-100"
              }`}
            >
              {/* Mobile thumbnail */}
              <span className="relative aspect-[4/3] w-24 shrink-0 overflow-hidden md:hidden">
                <Image src={item.cover} alt="" fill sizes="96px" className="object-cover" />
              </span>
              <span className="hidden w-10 font-mono text-xs text-muted md:inline">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-4xl leading-none tracking-wide transition-transform duration-300 group-hover:translate-x-2 sm:text-6xl lg:text-8xl">
                {item.title}
              </span>
              <span className="ml-auto hidden text-right text-xs uppercase tracking-widest text-muted lg:block">
                {item.meta}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

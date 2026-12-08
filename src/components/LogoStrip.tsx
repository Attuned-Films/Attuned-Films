import Image from "next/image";
import { logos } from "@/data/logos";

/** "Trusted by" scrolling logo strip. Fixed-height boxes = no layout shift. */
export function LogoStrip() {
  const row = [...logos, ...logos]; // duplicated so the loop is seamless
  return (
    <div className="marquee relative overflow-hidden">
      {/* edge fades (overlays, not mask-image, so the logo blend mode still works) */}
      <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[10%] bg-gradient-to-r from-black to-transparent" />
      <span aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[10%] bg-gradient-to-l from-black to-transparent" />
      <ul className="marquee-track flex w-max items-center gap-14 py-6">
        {row.map((logo, i) => (
          <li key={`${logo.file}-${i}`} className="relative h-14 w-32 shrink-0 md:h-16 md:w-40" aria-hidden={i >= logos.length}>
            <Image
              src={`/images/logos/${logo.file}`}
              alt={i < logos.length ? logo.name : ""}
              fill
              sizes="160px"
              className="logo-invert object-contain opacity-80"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

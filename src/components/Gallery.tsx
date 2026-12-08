import Image from "next/image";

/**
 * Stills gallery. Every cell is a fixed 3:2 box, so the page never jumps
 * while images load (zero CLS). Every 5th still spans the full width.
 */
export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  return (
    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {images.map((src, i) => {
        const wide = i % 5 === 0;
        return (
          <li key={src} className={`relative overflow-hidden bg-ink-2 ${wide ? "aspect-[21/9] sm:col-span-2" : "aspect-[3/2]"}`}>
            <Image
              src={src}
              alt={`${alt}, still ${i + 1}`}
              fill
              sizes={wide ? "(min-width: 1500px) 1400px, 100vw" : "(min-width: 640px) 50vw, 100vw"}
              className="object-cover transition duration-700 hover:scale-[1.03]"
            />
          </li>
        );
      })}
    </ul>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  youtubeId: string;
  title: string;
  /** Optional local poster image; defaults to YouTube's own thumbnail. */
  poster?: string;
  /** Load the poster eagerly (use for the first video on a page). */
  priority?: boolean;
  /** 9:16 vertical video */
  vertical?: boolean;
};

/**
 * Click-to-load YouTube player.
 * Shows a poster image + play button. The YouTube iframe (≈1 MB of JS) only
 * loads after the visitor clicks, so pages stay fast and nothing breaks if
 * YouTube is slow. Uses youtube-nocookie.com for privacy.
 */
export function YouTubeFacade({ youtubeId, title, poster, priority, vertical }: Props) {
  const [playing, setPlaying] = useState(false);
  const src = poster ?? `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`;

  return (
    <div
      className={`relative w-full overflow-hidden bg-ink-2 ${
        vertical ? "mx-auto aspect-[9/16] max-w-sm" : "aspect-video"
      }`}
    >
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 h-full w-full cursor-pointer"
          aria-label={`Play video: ${title}`}
        >
          <Image
            src={src}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1024px) 80vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-[1.02] group-hover:opacity-90"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-paper/80 bg-black/40 backdrop-blur-sm transition group-hover:scale-110 group-hover:bg-paper group-hover:text-ink md:h-20 md:w-20">
            <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-current" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          <span className="absolute bottom-3 left-4 right-4 truncate text-left text-xs uppercase tracking-widest text-paper/90">
            {title}
          </span>
        </button>
      )}
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/data/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-black/70 to-transparent">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-5 md:px-10">
        <Link href="/" className="relative block h-5 w-40 md:h-6 md:w-48" aria-label="Attuned Films home">
          <Image
            src="/images/brand/attuned-films-wordmark.png"
            alt="Attuned Films"
            fill
            priority
            sizes="192px"
            className="logo-invert object-contain object-left"
          />
        </Link>

        <nav className="hidden gap-8 md:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-xs uppercase tracking-[0.2em] transition hover:text-accent ${
                pathname.startsWith(item.href) ? "text-accent" : "text-paper"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="text-xs uppercase tracking-[0.2em] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="fixed inset-0 top-16 z-40 bg-ink px-5 pt-10 md:hidden" aria-label="Mobile">
          <ul className="space-y-4">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)} className="font-display text-6xl tracking-wide">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

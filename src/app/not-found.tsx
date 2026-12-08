import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[80svh] flex-col items-center justify-center px-5 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-muted">404</p>
      <h1 className="mt-2 font-display text-7xl tracking-wide md:text-9xl">Lost the shot</h1>
      <Link href="/work" className="mt-8 border border-paper px-8 py-3 text-xs uppercase tracking-[0.25em] hover:bg-paper hover:text-ink">
        See the work
      </Link>
    </div>
  );
}

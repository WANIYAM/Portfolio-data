import Link from "next/link";

export default function NotFound() {
  return (
    <section className="ca-grid flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
      <p className="ca-hand text-3xl text-[var(--ca-ink)]">oops, nothing here!</p>
      <h1 className="ca-display mt-2 text-8xl leading-none tracking-tight sm:text-9xl">404</h1>
      <p className="mt-4 max-w-md text-lg text-[var(--ca-ink)]/75">
        This page doesn&apos;t exist, or it moved somewhere else.
      </p>
      <Link
        href="/"
        className="ca-mono mt-8 border-2 border-[var(--ca-ink)] bg-[var(--ca-yellow)] px-6 py-3 text-sm font-bold uppercase tracking-widest text-[var(--ca-ink)] shadow-[4px_4px_0_var(--ca-ink)] transition hover:translate-x-0.5 hover:translate-y-0.5"
      >
        Back to Home
      </Link>
    </section>
  );
}

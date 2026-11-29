"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function Footer() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;

  return (
    <footer className="ca-grid relative">
      <svg
        viewBox="0 0 1440 130"
        fill="none"
        preserveAspectRatio="none"
        className="h-16 w-full sm:h-24"
        aria-hidden="true"
      >
        <path d="M-10 120C420 10 1030 4 1450 80" stroke="var(--ca-tick)" strokeWidth="1.5" />
      </svg>

      <div className="px-4 pb-10 pt-6 sm:px-8 lg:px-20">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="ca-display max-w-full break-words text-[clamp(2.75rem,10vw,6rem)] uppercase leading-none tracking-tight text-[var(--ca-ink)] sm:text-8xl">
              {PORTFOLIO_DATA.name}
            </p>
            <p className="ca-mono mt-4 inline-flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.2em] text-[var(--ca-ink)]">
              <span className="h-3 w-3 rounded-full bg-[var(--ca-blue)]" />
              {PORTFOLIO_DATA.role}
            </p>
          </div>

          <div className="flex flex-col items-start gap-5 md:items-end">
            <nav className="flex flex-wrap gap-1">
              <Link
                className="ca-mono px-3.5 py-2 text-sm font-bold uppercase tracking-widest text-[var(--ca-ink)] transition-colors hover:bg-[var(--ca-blue)] hover:text-white"
                href="/about"
              >
                About
              </Link>
              <Link
                className="ca-mono px-3.5 py-2 text-sm font-bold uppercase tracking-widest text-[var(--ca-ink)] transition-colors hover:bg-[var(--ca-blue)] hover:text-white"
                href="/case-studies"
              >
                Case Study
              </Link>
              <Link
                className="ca-mono px-3.5 py-2 text-sm font-bold uppercase tracking-widest text-[var(--ca-ink)] transition-colors hover:bg-[var(--ca-blue)] hover:text-white"
                href="/playground"
              >
                Playground
              </Link>
            </nav>

            <div className="flex gap-3">
              <a
                href={PORTFOLIO_DATA.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white text-[var(--ca-ink)] shadow-[1.5px_1.5px_0_rgba(25,21,16,0.25)] transition-transform duration-200 hover:-translate-y-0.5"
                style={{ backgroundColor: "var(--ca-yellow)" }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href={PORTFOLIO_DATA.links.email}
                aria-label="Email"
                className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white text-[var(--ca-ink)] shadow-[1.5px_1.5px_0_rgba(25,21,16,0.25)] transition-transform duration-200 hover:-translate-y-0.5"
                style={{ backgroundColor: "var(--ca-magenta)" }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 text-sm text-[var(--ca-ink)]/70 sm:flex-row">
          <span>© 2026 {PORTFOLIO_DATA.name}</span>
          <a
            href="https://portfoliofy.io/?ref=badge"
            target="_blank"
            rel="noopener noreferrer"
            className="ca-mono inline-flex items-center gap-1.5 rounded-full bg-[var(--ca-chrome)] px-3.5 py-2 font-bold uppercase tracking-wide text-[var(--ca-ink)] transition-opacity hover:opacity-80"
          >
            ✦ Made with Portfoliofy
          </a>
        </div>
      </div>
    </footer>
  );
}
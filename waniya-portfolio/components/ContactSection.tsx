import Link from "next/link";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Reveal, SplitChars } from "@/components/Reveal";
import ContactReactionCard from "@/components/ContactReactionCard";

export default function ContactSection({
  surfaceClass = "ca-grid",
}: {
  surfaceClass?: string;
}) {
  return (
    <section id="contact" className={`${surfaceClass} relative scroll-mt-24`}>
      <div className="group/talk relative mx-auto flex max-w-3xl flex-col items-center gap-5 px-4 pb-4 pt-16 text-center sm:gap-6 sm:pt-20">
        <Reveal initialStyle={{ opacity: 0, transform: "scale(0.85)" }}>
          <svg viewBox="0 0 200 200" className="h-52 w-52 overflow-visible sm:h-64 sm:w-64" aria-hidden="true">
            <circle cx="100" cy="100" r="88" fill="var(--ca-yellow)" stroke="var(--ca-ink)" strokeWidth="3" />
            <circle cx="56" cy="120" r="12" fill="var(--ca-magenta)" opacity="0.45" />
            <circle cx="144" cy="120" r="12" fill="var(--ca-magenta)" opacity="0.45" />
            <g className="ca-blink">
              <rect x="65" y="68" width="16" height="42" rx="8" fill="var(--ca-ink)" />
              <rect x="119" y="68" width="16" height="42" rx="8" fill="var(--ca-ink)" />
            </g>
            <path
              d="M62 130 Q100 172 138 130"
              fill="none"
              stroke="var(--ca-ink)"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>
        </Reveal>

        <span className="ca-display inline-block text-7xl uppercase leading-[0.9] tracking-tight text-[var(--ca-ink)] sm:text-9xl">
          <SplitChars text={PORTFOLIO_DATA.contact.title} translateY="0.5em" />
        </span>

        <Reveal initialStyle={{ opacity: 0, transform: "translateY(28px)" }}>
          <p className="ca-hand mx-auto max-w-xl text-2xl leading-snug text-[var(--ca-ink)]/80 sm:text-3xl">
            {PORTFOLIO_DATA.contact.description}
          </p>
        </Reveal>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-30 hidden h-72 w-72 -translate-x-1/2 -translate-y-1/2 scale-[0.35] opacity-0 transition-[opacity,transform] duration-300 ease-out [backdrop-filter:invert(1)] group-hover/talk:scale-100 group-hover/talk:opacity-100 lg:block"
        >
          <span className="absolute -left-2 -top-2 h-4 w-4 bg-[var(--ca-ink)]" />
          <span className="absolute -right-2 -top-2 h-4 w-4 bg-[var(--ca-ink)]" />
          <span className="absolute -bottom-2 -left-2 h-4 w-4 bg-[var(--ca-ink)]" />
          <span className="absolute -bottom-2 -right-2 h-4 w-4 bg-[var(--ca-ink)]" />
        </span>
      </div>

      <div className="px-4 pb-20 pt-10 sm:px-8 lg:px-20">
        <div className="relative mx-auto max-w-4xl">
          <Reveal
            className="relative z-20 mb-6 flex justify-center lg:absolute lg:-left-24 lg:-top-14 lg:mb-0 lg:block lg:w-80"
            initialStyle={{ opacity: 0, transform: "translateY(28px)" }}
          >
            <ContactReactionCard />
          </Reveal>

          <Link aria-label="Go to contact page" className="group relative block" href="/contact">
            <span aria-hidden="true" className="absolute -left-5 -top-3 z-10 h-6 w-28 -rotate-[8deg] bg-white/60 shadow-[0_1px_3px_rgba(17,18,18,0.15)]" />
            <span aria-hidden="true" className="absolute -right-5 -top-3 z-10 h-6 w-28 rotate-[8deg] bg-white/60 shadow-[0_1px_3px_rgba(17,18,18,0.15)]" />
            <div className="ca-doodle-box relative flex flex-col items-center gap-2 border-[3px] border-[var(--ca-ink)] bg-[var(--ca-yellow)] px-6 py-16 text-center shadow-[8px_12px_0_var(--ca-ink)] sm:gap-3 sm:py-24">
              <p className="ca-hand text-3xl text-[var(--ca-ink)] sm:text-4xl">
                {PORTFOLIO_DATA.contact.bannerTagline}
              </p>
              <span className="ca-display text-7xl uppercase leading-none tracking-tight text-[var(--ca-ink)] sm:text-[9rem]">
                {PORTFOLIO_DATA.contact.banner}
              </span>
              <span className="ca-mono mt-3 inline-flex items-center gap-2 border-b-2 border-[var(--ca-ink)] pb-1 text-sm font-bold uppercase tracking-[0.2em] text-[var(--ca-ink)] transition-transform duration-200 group-hover:translate-x-1">
                drop a line
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="h-4 w-4" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

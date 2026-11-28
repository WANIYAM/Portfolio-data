import Link from "next/link";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Reveal, SplitChars } from "@/components/Reveal";
import Polaroid from "@/components/Polaroid";
import ProjectCard from "@/components/ProjectCard";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="ca-grid relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-4 pb-12 pt-4 sm:pb-16">
        <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
          <div className="absolute left-[12%] top-[52%]">
            <span className="flex h-20 w-20 -rotate-6 items-center justify-center rounded-full bg-[var(--ca-orange)] p-1.5" />
          </div>
          <div className="absolute right-[12%] top-[56%]">
            <span className="flex h-20 w-20 rotate-6 items-center justify-center rounded-full bg-[var(--ca-orange)] p-1.5" />
          </div>
        </div>

        <div className="relative mx-auto flex max-w-5xl flex-col items-center pt-1 text-center sm:pt-2">
          <div className="group/name relative flex w-full flex-col items-center">
            <div className="flex flex-col items-center text-[var(--ca-ink)]">
              <p className="ca-hand text-2xl sm:text-3xl">{PORTFOLIO_DATA.hero.label}</p>
              <svg
                viewBox="0 0 64 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                className="mt-1 h-3 w-20"
                aria-hidden="true"
              >
                <path d="M3 4c18-3 40-3 58 0" />
                <path d="M9 9c14-2.5 32-2.5 46 0" />
              </svg>
            </div>

            <div className="mt-4 flex flex-wrap justify-center gap-2 lg:hidden">
              <Reveal initialStyle={{ opacity: 0, transform: "translateY(-28px) rotate(-7.2deg)" }}>
                <span
                  className="ca-mono inline-block rounded-full border-[3px] border-white px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-[var(--ca-ink)] shadow-[0_4px_10px_rgba(25,21,16,0.25)]"
                  style={{ backgroundColor: "var(--ca-yellow-soft)" }}
                >
                  {PORTFOLIO_DATA.hero.note}
                </span>
              </Reveal>
            </div>

            <div className="relative mt-5">
              <Reveal initialStyle={{ opacity: 0, transform: "scale(0.55)" }}>
                <div
                  className="ca-doodle-box relative inline-block border-[3px] px-5 py-1 sm:px-10 sm:py-2"
                  style={{ borderColor: "var(--ca-orange)" }}
                >
                  <span className="ca-display inline-block text-[24vw] leading-[0.95] tracking-tight text-[var(--ca-ink)] sm:text-9xl lg:text-[12rem]">
                    <SplitChars text={PORTFOLIO_DATA.hero.nameDisplay} translateY="0.7em" baseDelay={0.05} />
                  </span>
                </div>
              </Reveal>

              {/* Floating Stickers Desktop */}
              <div className="pointer-events-none absolute -inset-x-24 -inset-y-6 hidden lg:block">
                <div className="pointer-events-auto absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2">
                  <Reveal
                    delay={0.25}
                    initialStyle={{ opacity: 0, transform: "translateY(-28px) rotate(-14.4deg)" }}
                  >
                    <span
                      className="ca-mono inline-block rounded-full border-[3px] border-white px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-[var(--ca-ink)] shadow-[0_4px_10px_rgba(25,21,16,0.25)]"
                      style={{ backgroundColor: "var(--ca-yellow-soft)" }}
                    >
                      {PORTFOLIO_DATA.hero.note}
                    </span>
                  </Reveal>
                </div>

                <div className="pointer-events-auto absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2">
                  <Reveal
                    delay={0.35}
                    initialStyle={{ opacity: 0, transform: "translateY(-140px) rotate(-7.2deg)" }}
                  >
                    <span className="relative inline-block">
                      <span
                        className="ca-hand inline-block px-4 py-2 text-2xl leading-snug text-[var(--ca-ink)] shadow-[2px_3px_8px_rgba(17,18,18,0.18)]"
                        style={{ backgroundColor: "var(--ca-yellow)" }}
                      >
                        {PORTFOLIO_DATA.hero.role}
                      </span>
                      <svg
                        viewBox="0 0 40 40"
                        fill="none"
                        stroke="var(--ca-ink)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="absolute -right-7 -top-4 h-8 w-8 -scale-x-100"
                        aria-hidden="true"
                      >
                        <path d="M34 33 C 25 24, 15 21, 9 9" />
                        <path d="M8 21 L 7 7 L 21 11" />
                      </svg>
                    </span>
                  </Reveal>
                </div>

                <div className="pointer-events-auto absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2">
                  <Reveal
                    delay={0.4}
                    initialStyle={{ opacity: 0, transform: "translateY(-140px) rotate(3.6deg)" }}
                  >
                    <span className="relative inline-block">
                      <svg
                        viewBox="0 0 40 40"
                        fill="none"
                        stroke="var(--ca-ink)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="absolute -left-6 -top-6 h-8 w-8"
                        aria-hidden="true"
                      >
                        <path d="M34 33 C 25 24, 15 21, 9 9" />
                        <path d="M8 21 L 7 7 L 21 11" />
                      </svg>
                      <span
                        className="ca-hand inline-block px-4 py-2 text-2xl leading-snug text-[var(--ca-ink)] shadow-[2px_3px_8px_rgba(17,18,18,0.18)]"
                        style={{ backgroundColor: "var(--ca-mint)" }}
                      >
                        {PORTFOLIO_DATA.hero.location}
                      </span>
                    </span>
                  </Reveal>
                </div>
              </div>
            </div>

            <p className="ca-mono mt-6 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--ca-ink)] sm:text-sm">
              <span className="h-3 w-3 rounded-full bg-[var(--ca-blue)]" />
              {PORTFOLIO_DATA.hero.status}
            </p>

            {/* Invert Hover Lens */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 z-30 hidden h-72 w-72 -translate-x-1/2 -translate-y-1/2 scale-[0.35] opacity-0 transition-[opacity,transform] duration-300 ease-out [backdrop-filter:invert(1)] group-hover/name:scale-100 group-hover/name:opacity-100 lg:block"
            >
              <span className="absolute -left-2 -top-2 h-4 w-4 bg-[var(--ca-ink)]" />
              <span className="absolute -right-2 -top-2 h-4 w-4 bg-[var(--ca-ink)]" />
              <span className="absolute -bottom-2 -left-2 h-4 w-4 bg-[var(--ca-ink)]" />
              <span className="absolute -bottom-2 -right-2 h-4 w-4 bg-[var(--ca-ink)]" />
            </span>
          </div>

          {/* Mobile Stickers */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-5 lg:hidden">
            <Reveal initialStyle={{ opacity: 0, transform: "translateY(-90px) rotate(-5.4deg)" }}>
              <span
                className="ca-hand inline-block px-4 py-2 text-xl leading-snug text-[var(--ca-ink)] shadow-[2px_3px_8px_rgba(17,18,18,0.18)] sm:text-2xl"
                style={{ backgroundColor: "var(--ca-yellow)" }}
              >
                {PORTFOLIO_DATA.hero.role}
              </span>
            </Reveal>
            <Reveal initialStyle={{ opacity: 0, transform: "translateY(-90px) rotate(3.6deg)" }}>
              <span
                className="ca-hand inline-block px-4 py-2 text-xl leading-snug text-[var(--ca-ink)] shadow-[2px_3px_8px_rgba(17,18,18,0.18)] sm:text-2xl"
                style={{ backgroundColor: "var(--ca-mint)" }}
              >
                {PORTFOLIO_DATA.hero.location}
              </span>
            </Reveal>
          </div>

          <h1 className="mt-10 max-w-3xl text-4xl font-semibold leading-[1.15] tracking-tight text-[var(--ca-ink)] sm:mt-14 sm:text-6xl">
            <span>I </span>
            <span>turn </span>
            <span>
              data{" "}
              <svg
                viewBox="0 0 40 40"
                className="ca-spin-slow inline-block h-[0.85em] w-[0.85em] align-[-0.08em]"
                aria-hidden="true"
              >
                <circle cx="20" cy="20" r="18" fill="var(--ca-green)" stroke="var(--ca-ink)" strokeWidth="2" />
                <circle cx="20" cy="20" r="11" fill="var(--ca-surface)" />
                <circle cx="20" cy="20" r="5" fill="var(--ca-green)" />
                <circle cx="14" cy="9" r="2.4" fill="var(--ca-ink)" />
              </svg>
            </span>{" "}
            <span>into </span>
            <span>decisions </span>
            <span>that </span>
            <span>
              matter.{" "}
              <svg
                viewBox="0 0 40 40"
                className="ca-spin-slow inline-block h-[0.85em] w-[0.85em] align-[-0.08em]"
                aria-hidden="true"
              >
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                  <ellipse
                    key={deg}
                    cx="20"
                    cy="8"
                    rx="4.6"
                    ry="8"
                    fill="var(--ca-magenta)"
                    transform={`rotate(${deg} 20 20)`}
                  />
                ))}
                <circle cx="20" cy="20" r="4" fill="var(--ca-ink)" />
              </svg>
            </span>
          </h1>

          <Link
            href="/contact"
            className="group/cta ca-mono relative mt-9 inline-flex items-center gap-3 border-2 border-[var(--ca-ink)] bg-[var(--ca-ink)] py-2.5 pl-2.5 pr-6 text-sm font-bold uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:bg-transparent hover:text-[var(--ca-ink)]"
          >
            <span className="flex h-9 w-9 items-center justify-center bg-[var(--ca-blue)] text-[var(--ca-ink)] transition-colors duration-200 group-hover/cta:bg-[var(--ca-magenta)] group-hover/cta:text-[var(--ca-blue)]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
            {PORTFOLIO_DATA.hero.ctaPrimary}
          </Link>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="ca-grid relative scroll-mt-24 px-4 pb-20 sm:pb-28">
        <svg
          viewBox="0 0 1440 130"
          fill="none"
          preserveAspectRatio="none"
          className="-mx-4 h-16 w-[calc(100%+2rem)] sm:h-24"
          aria-hidden="true"
        >
          <path d="M-10 120C420 10 1030 4 1450 80" stroke="var(--ca-tick)" strokeWidth="1.5" />
        </svg>

        <p className="ca-hand pl-[8%] text-2xl text-[var(--ca-ink)] sm:text-3xl">{PORTFOLIO_DATA.bio.label}</p>

        <div className="pointer-events-none absolute inset-0 z-0 hidden lg:block">
          <Reveal
            className="absolute left-[3%] top-[36%] w-56 xl:left-[5%] xl:w-64"
            initialStyle={{ opacity: 0, transform: "translateY(-28px) rotate(-12.6deg)" }}
          >
            <span className="pointer-events-auto block w-full">
              <Polaroid src={PORTFOLIO_DATA.bio.photos[0].src} />
            </span>
          </Reveal>
          <Reveal
            className="absolute right-[3%] top-[20%] w-56 xl:right-[5%] xl:w-64"
            initialStyle={{ opacity: 0, transform: "translateY(-28px) rotate(14.4deg)" }}
          >
            <span className="pointer-events-auto block w-full">
              <Polaroid src={PORTFOLIO_DATA.bio.photos[1].src} />
            </span>
          </Reveal>
        </div>

        <div className="relative z-10 mx-auto mt-10 max-w-5xl sm:mt-16">
          <div className="flex flex-col items-center text-center">
            <div
              className="ca-doodle-box relative inline-block border-2 px-5 py-2"
              style={{ borderColor: "var(--ca-ink)" }}
            >
              <span className="text-3xl font-medium text-[var(--ca-ink)] sm:text-4xl">
                {PORTFOLIO_DATA.bio.badge}
              </span>
            </div>

            <Reveal className="mt-10" initialStyle={{ opacity: 0, transform: "translateY(28px)" }}>
              <p className="ca-hand mx-auto max-w-3xl text-3xl font-medium leading-[1.2] text-[var(--ca-ink)] sm:text-4xl lg:text-5xl">
                {PORTFOLIO_DATA.bio.body}
              </p>
            </Reveal>

            <div className="mt-10 flex justify-center gap-6 lg:hidden">
              <Polaroid src={PORTFOLIO_DATA.bio.photos[0].src} className="-rotate-3 w-40" />
              <Polaroid src={PORTFOLIO_DATA.bio.photos[1].src} className="rotate-3 w-40" />
            </div>

            <div className="mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-3 sm:mt-14">
              {PORTFOLIO_DATA.bio.skills.map((skill, idx) => (
                <Reveal
                  key={skill.label}
                  delay={idx * 0.06}
                  className="flex items-center gap-3"
                  initialStyle={{ opacity: 0, transform: "scale(0.8)" }}
                >
                  <span
                    className="inline-flex min-h-14 max-w-[calc(100%-4.25rem)] items-center justify-center px-4 text-center text-xl font-semibold tracking-tight text-white sm:h-[4.5rem] sm:max-w-none sm:px-8 sm:text-3xl"
                    style={{ backgroundColor: skill.color, clipPath: skill.clip }}
                  >
                    {skill.label}
                  </span>
                  <span
                    className="relative inline-block h-14 w-14 shrink-0 sm:h-[4.5rem] sm:w-[4.5rem]"
                    style={{ backgroundColor: skill.color, clipPath: skill.emojiClip }}
                    aria-hidden="true"
                  >
                    <span className="ca-emoji-a absolute inset-0 flex items-center justify-center text-3xl sm:text-4xl">
                      {skill.emojiA}
                    </span>
                    <span className="ca-emoji-b absolute inset-0 flex items-center justify-center text-3xl sm:text-4xl">
                      {skill.emojiB}
                    </span>
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED WORKS SECTION */}
      <section id="work" className="ca-grid scroll-mt-24 pb-24 pt-10 sm:pt-16">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-4 pb-16 text-center sm:pb-24">
          <div className="flex flex-col items-center">
            <p className="ca-hand text-2xl text-[var(--ca-ink)] sm:text-3xl">
              {PORTFOLIO_DATA.case_studies.label}
            </p>
            <svg
              viewBox="0 0 64 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              className="mt-1 h-3 w-24"
              aria-hidden="true"
            >
              <path d="M3 4c18-3 40-3 58 0" />
              <path d="M9 9c14-2.5 32-2.5 46 0" />
            </svg>
          </div>

          <span className="mt-6 block text-center">
            <span className="ca-display inline-block max-w-[9ch] text-center text-6xl leading-[0.92] tracking-tight text-[var(--ca-ink)] sm:text-8xl lg:text-9xl">
              <SplitChars text={PORTFOLIO_DATA.case_studies.title} translateY="0.5em" />
            </span>
          </span>

          <Reveal
            className="mt-8 max-w-md"
            initialStyle={{ opacity: 0, transform: "translateY(-28px) rotate(-5.4deg)" }}
          >
            <span
              className="inline-block px-6 py-2.5 text-base font-medium leading-snug text-[var(--ca-ink)] shadow-sm [clip-path:polygon(1.5%_0,100%_8%,98.5%_100%,0_92%)]"
              style={{ backgroundColor: "var(--ca-yellow-soft)" }}
            >
              {PORTFOLIO_DATA.case_studies.description}
            </span>
          </Reveal>
        </div>

        <div className="flex flex-col gap-16 px-4 sm:px-8 lg:gap-[12vh] lg:px-20">
          {PORTFOLIO_DATA.case_studies.items.map((item) => (
            <ProjectCard key={item.slug} item={item} />
          ))}
        </div>
      </section>

      <ContactSection surfaceClass="ca-grid" />
    </>
  );
}
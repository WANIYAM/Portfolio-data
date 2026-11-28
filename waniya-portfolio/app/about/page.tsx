"use client";

import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Reveal, SplitChars } from "@/components/Reveal";
import Polaroid from "@/components/Polaroid";
import ContactSection from "@/components/ContactSection";

const CLIP_BIO =
  "polygon(2% 6%, 12% 0%, 25% 4%, 40% 1%, 55% 5%, 70% 0%, 85% 4%, 98% 1%, 96% 15%, 100% 30%, 97% 45%, 100% 60%, 96% 75%, 99% 90%, 97% 98%, 85% 96%, 70% 100%, 55% 96%, 40% 100%, 25% 95%, 12% 100%, 3% 97%, 1% 85%, 4% 70%, 0% 55%, 3% 40%, 0% 25%, 2% 12%)";

const CLIP_STORY =
  "polygon(1% 8%, 10% 2%, 22% 6%, 35% 0%, 48% 5%, 62% 1%, 76% 6%, 90% 1%, 99% 6%, 97% 20%, 100% 35%, 98% 50%, 100% 66%, 97% 80%, 99% 94%, 88% 98%, 74% 94%, 60% 99%, 46% 95%, 32% 100%, 18% 96%, 6% 99%, 2% 88%, 5% 74%, 1% 60%, 4% 46%, 0% 32%, 3% 18%)";

const CLIP_WORK =
  "polygon(3% 3%, 16% 1%, 28% 5%, 44% 0%, 58% 4%, 72% 1%, 84% 5%, 97% 2%, 100% 18%, 96% 32%, 100% 48%, 97% 64%, 100% 80%, 96% 94%, 98% 99%, 84% 95%, 68% 100%, 52% 96%, 38% 100%, 22% 95%, 8% 99%, 1% 92%, 4% 78%, 0% 62%, 3% 48%, 0% 34%, 4% 20%, 1% 8%)";

export default function AboutPage() {
  const b = PORTFOLIO_DATA.bio;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const principleCards = [
    {
      bg: "var(--ca-cyan)",
      rotate: "-rotate-1",
      tape1: "-left-5 -top-2 h-5 w-16 -rotate-[40deg]",
      tape2: "-right-4 bottom-8 h-5 w-14 rotate-[62deg]",
    },
    {
      bg: "var(--ca-yellow-soft)",
      rotate: "rotate-1",
      tape1: "-right-5 -top-2 h-5 w-16 rotate-[40deg]",
      tape2: "-left-4 bottom-10 h-5 w-14 -rotate-[62deg]",
    },
    {
      bg: "var(--ca-purple)",
      rotate: "-rotate-2",
      tape1: "-left-4 top-1/2 h-5 w-14 -rotate-[78deg]",
      tape2: "-right-5 -top-2 h-5 w-16 rotate-[36deg]",
    },
  ];

  return (
    <>
      <main className="ca-grid relative px-4 pb-24 pt-10 sm:pt-14">
        {/* Desktop Floating Left Tabs */}
        <nav
          className="fixed left-0 top-1/3 z-40 hidden flex-col gap-3 lg:flex"
          aria-label="About sections"
        >
          <button
            type="button"
            onClick={() => scrollTo("bio")}
            className="ca-mono flex cursor-pointer items-center gap-2 rounded-r-xl border-2 border-l-0 border-[var(--ca-ink)] py-3 pl-3 pr-5 text-[11px] font-bold uppercase tracking-widest text-[var(--ca-ink)] shadow-[3px_3px_0_var(--ca-ink)] transition-transform duration-200 hover:translate-x-1"
            style={{ backgroundColor: "var(--ca-yellow)" }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="12" r="3.5" fill="white" />
            </svg>
            Main bio
          </button>

          <button
            type="button"
            onClick={() => scrollTo("story")}
            className="ca-mono flex cursor-pointer items-center gap-2 rounded-r-xl border-2 border-l-0 border-[var(--ca-ink)] py-3 pl-3 pr-5 text-[11px] font-bold uppercase tracking-widest text-[var(--ca-ink)] shadow-[3px_3px_0_var(--ca-ink)] transition-transform duration-200 hover:translate-x-1"
            style={{ backgroundColor: "var(--ca-magenta)" }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
              <path d="M12 2l10 10-10 10L2 12z" />
            </svg>
            How I think
          </button>

          <button
            type="button"
            onClick={() => scrollTo("work")}
            className="ca-mono flex cursor-pointer items-center gap-2 rounded-r-xl border-2 border-l-0 border-[var(--ca-ink)] py-3 pl-3 pr-5 text-[11px] font-bold uppercase tracking-widest text-white shadow-[3px_3px_0_var(--ca-ink)] transition-transform duration-200 hover:translate-x-1"
            style={{ backgroundColor: "var(--ca-blue)" }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
              <path d="M12 2 15 9l7 3-7 3-3 7-3-7-7-3 7-3 3-7Z" />
            </svg>
            Experience
          </button>
        </nav>

        <div className="mx-auto max-w-4xl">
          <span className="mt-4 inline-block">
            <span className="ca-display inline-block text-7xl leading-[0.9] tracking-tight text-[var(--ca-ink)] sm:text-9xl xl:text-[12rem]">
              <SplitChars text="ABOUT" translateY="0.5em" />
            </span>
          </span>

          {/* Mobile Section Pills */}
          <div className="mt-6 flex flex-wrap gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => scrollTo("bio")}
              className="ca-mono flex items-center gap-1.5 rounded-full bg-[var(--ca-chrome)] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[var(--ca-ink)]"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="3.5" fill="white" />
              </svg>
              Main bio
            </button>
            <button
              type="button"
              onClick={() => scrollTo("story")}
              className="ca-mono flex items-center gap-1.5 rounded-full bg-[var(--ca-chrome)] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[var(--ca-ink)]"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3" aria-hidden="true">
                <path d="M12 2l10 10-10 10L2 12z" />
              </svg>
              How I think
            </button>
            <button
              type="button"
              onClick={() => scrollTo("work")}
              className="ca-mono flex items-center gap-1.5 rounded-full bg-[var(--ca-chrome)] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[var(--ca-ink)]"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3" aria-hidden="true">
                <path d="M12 2 15 9l7 3-7 3-3 7-3-7-7-3 7-3 3-7Z" />
              </svg>
              Experience
            </button>
          </div>

          {/* SECTION 1: MAIN BIO */}
          <section id="bio" className="mt-14 scroll-mt-28 sm:mt-20">
            <span
              className="ca-mono -rotate-2 inline-block bg-[var(--ca-yellow)] px-4 py-2 text-sm font-bold uppercase tracking-widest text-[var(--ca-ink)] [filter:drop-shadow(2px_3px_3px_rgba(17,18,18,0.18))] sm:text-base"
              style={{ clipPath: CLIP_BIO }}
            >
              Main bio
            </span>

            <div className="ca-doodle-box relative mt-6 border-2 border-[var(--ca-yellow)] p-6 sm:p-10">
              <div className="lg:pr-56">
                <p className="ca-hand text-2xl font-medium leading-snug text-[var(--ca-ink)] sm:text-4xl">
                  {b.body}
                </p>

                <div className="mt-8 flex max-w-2xl flex-col gap-4">
                  {b.story.split("\n\n").map((paragraph, i) => (
                    <p key={i} className="text-base leading-relaxed text-[var(--ca-ink)]/80">
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="relative mt-8 max-w-xl -rotate-1 bg-[var(--ca-yellow-soft)] p-5 text-sm leading-relaxed text-[var(--ca-ink)] shadow-[3px_5px_14px_rgba(17,18,18,0.18)] sm:text-base">
                  <span
                    aria-hidden="true"
                    className="absolute -left-4 -top-2 z-10 h-5 w-16 -rotate-[38deg] bg-white/55 shadow-[0_1px_3px_rgba(17,18,18,0.15)]"
                  />
                  {b.callout}
                </div>

                <div className="mt-8 max-w-md -rotate-2 bg-[var(--ca-yellow-soft)] p-4 text-sm leading-relaxed text-[var(--ca-ink)] shadow-[2px_3px_10px_rgba(17,18,18,0.14)] sm:ml-16 sm:text-base">
                  {b.note}
                </div>
              </div>

              {/* Floating Polaroid + Name Pill */}
              <div className="mt-10 flex items-end justify-center gap-4 lg:absolute lg:right-0 lg:top-1 lg:mt-0 lg:block">
                <Reveal initialStyle={{ opacity: 0, transform: "translateY(-28px) rotate(10.8deg)" }}>
                  <Polaroid src={b.photos[0].src} className="rotate-0 w-36 lg:w-44" />
                </Reveal>
                <span className="relative mt-4 inline-block lg:mt-5">
                  <span
                    className="ca-mono inline-block rounded-full border-[3px] border-white px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-[var(--ca-ink)] shadow-[0_4px_10px_rgba(25,21,16,0.25)]"
                    style={{ backgroundColor: "var(--ca-yellow)" }}
                  >
                    {PORTFOLIO_DATA.name}
                  </span>
                  <svg
                    viewBox="0 0 40 40"
                    fill="none"
                    stroke="var(--ca-ink)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="absolute -left-6 -top-5 h-8 w-8"
                    aria-hidden="true"
                  >
                    <path d="M34 33 C 25 24, 15 21, 9 9" />
                    <path d="M8 21 L 7 7 L 21 11" />
                  </svg>
                </span>
              </div>
            </div>
          </section>

          {/* SECTION 2: HOW I THINK */}
          <section id="story" className="mt-16 scroll-mt-28 sm:mt-24">
            <span
              className="ca-mono inline-block rotate-2 bg-[var(--ca-magenta)] px-4 py-2 text-sm font-bold uppercase tracking-widest text-[var(--ca-ink)] [filter:drop-shadow(2px_3px_3px_rgba(17,18,18,0.18))] sm:text-base"
              style={{ clipPath: CLIP_STORY }}
            >
              {b.storyLabel}
            </span>

            <div className="ca-doodle-box relative mt-6 border-2 border-[var(--ca-magenta)] p-6 sm:p-10">
              {/* Floating Pill on Right Edge */}
              <div
                className="pointer-events-none absolute -right-2 top-[54%] hidden rotate-[-8deg] lg:block"
                aria-hidden="true"
              >
                <span className="relative">
                  <svg
                    viewBox="0 0 40 40"
                    fill="none"
                    stroke="var(--ca-ink)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="absolute -left-6 -top-5 h-8 w-8"
                    aria-hidden="true"
                  >
                    <path d="M34 33 C 25 24, 15 21, 9 9" />
                    <path d="M8 21 L 7 7 L 21 11" />
                  </svg>
                  <span
                    className="ca-mono inline-block rounded-full border-[3px] border-white px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-[var(--ca-ink)] shadow-[0_4px_10px_rgba(25,21,16,0.25)]"
                    style={{ backgroundColor: "var(--ca-magenta)" }}
                  >
                    {b.storyLabel}
                  </span>
                </span>
              </div>

              <div className="flex flex-col gap-12 lg:gap-16 lg:pr-24">
                {b.principles.map((pr, idx) => {
                  const cfg = principleCards[idx] ?? principleCards[0];
                  return (
                    <Reveal
                      key={pr.title}
                      delay={idx * 0.08}
                      initialStyle={{ opacity: 0, transform: "translateY(28px)" }}
                    >
                      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-10">
                        <div
                          className={`relative w-full max-w-xl p-6 pt-7 shadow-[2px_6px_18px_rgba(17,18,18,0.22)] sm:p-8 sm:pt-9 ${cfg.rotate}`}
                          style={{ backgroundColor: cfg.bg }}
                        >
                          <span
                            aria-hidden="true"
                            className={`absolute z-10 bg-white/55 shadow-[0_1px_3px_rgba(17,18,18,0.15)] ${cfg.tape1}`}
                          />
                          <span
                            aria-hidden="true"
                            className={`absolute z-10 bg-white/55 shadow-[0_1px_3px_rgba(17,18,18,0.15)] ${cfg.tape2}`}
                          />
                          <h3 className="text-2xl font-semibold tracking-tight text-[var(--ca-ink)] sm:text-3xl">
                            {pr.title}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-[var(--ca-ink)]/85 sm:text-base">
                            {pr.body}
                          </p>
                        </div>

                        <div className="flex items-center gap-3 self-center">
                          <svg
                            viewBox="0 0 48 24"
                            fill="none"
                            stroke="var(--ca-ink)"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            className="h-6 w-12 shrink-0"
                            aria-hidden="true"
                          >
                            <path d="M2 6c12 10 26 14 40 12" />
                            <path d="M36 14l6 4-7 3" />
                          </svg>
                          <p className="ca-hand whitespace-nowrap text-2xl text-[var(--ca-ink)] sm:text-3xl">
                            {pr.note}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SECTION 3: EXPERIENCE */}
          <section id="work" className="mt-16 scroll-mt-28 sm:mt-24">
            <span
              className="ca-mono -rotate-2 inline-block bg-[var(--ca-blue)] px-4 py-2 text-sm font-bold uppercase tracking-widest text-white [filter:drop-shadow(2px_3px_3px_rgba(17,18,18,0.18))] sm:text-base"
              style={{ clipPath: CLIP_WORK }}
            >
              {b.workLabel}
            </span>

            <div className="ca-doodle-box mt-6 flex flex-col gap-7 border-2 border-[var(--ca-blue)] p-6 sm:p-10">
              {b.work.map((w) => (
                <Reveal
                  key={w.role}
                  initialStyle={{ opacity: 0, transform: "translateY(28px)" }}
                >
                  <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <div className="flex items-baseline gap-3 sm:gap-4">
                      <span
                        className="h-3 w-3 shrink-0 translate-y-0.5 bg-[var(--ca-blue)]"
                        aria-hidden="true"
                      />
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-4">
                        <p className="text-lg font-semibold text-[var(--ca-ink)]">{w.role}</p>
                        <p className="text-sm text-[var(--ca-ink)]/70">{w.company}</p>
                      </div>
                    </div>
                    <span className="ca-mono ml-6 inline-block bg-[var(--ca-blue)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white sm:ml-0">
                      {w.period}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        </div>
      </main>

      <ContactSection surfaceClass="ca-grid" />
    </>
  );
}
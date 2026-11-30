import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import ContactSection from "@/components/ContactSection";
import TapedFrame from "@/components/TapedFrame";

const TORN_CLIPS = [
  "polygon(2% 6%, 12% 0%, 25% 4%, 40% 1%, 55% 5%, 70% 0%, 85% 4%, 98% 1%, 96% 15%, 100% 30%, 97% 45%, 100% 60%, 96% 75%, 99% 90%, 97% 98%, 85% 96%, 70% 100%, 55% 96%, 40% 100%, 25% 95%, 12% 100%, 3% 97%, 1% 85%, 4% 70%, 0% 55%, 3% 40%, 0% 25%, 2% 12%)",
  "polygon(1% 8%, 10% 2%, 22% 6%, 35% 0%, 48% 5%, 62% 1%, 76% 6%, 90% 1%, 99% 6%, 97% 20%, 100% 35%, 98% 50%, 100% 66%, 97% 80%, 99% 94%, 88% 98%, 74% 94%, 60% 99%, 46% 95%, 32% 100%, 18% 96%, 6% 99%, 2% 88%, 5% 74%, 1% 60%, 4% 46%, 0% 32%, 3% 18%)",
  "polygon(3% 3%, 16% 1%, 28% 5%, 44% 0%, 58% 4%, 72% 1%, 84% 5%, 97% 2%, 100% 18%, 96% 32%, 100% 48%, 97% 64%, 100% 80%, 96% 94%, 98% 99%, 84% 95%, 68% 100%, 52% 96%, 38% 100%, 22% 95%, 8% 99%, 1% 92%, 4% 78%, 0% 62%, 3% 48%, 0% 34%, 4% 20%, 1% 8%)",
];

const STICKER_COLORS = [
  "var(--ca-cyan)",
  "var(--ca-yellow-soft)",
  "var(--ca-purple)",
  "var(--ca-mint)",
];

const STICKER_ROTATIONS = ["-rotate-2", "rotate-2", "rotate-1", "-rotate-1"];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = PORTFOLIO_DATA.case_studies.items.find((p) => p.slug === slug);
  return {
    title: item ? `${item.title} · Waniya Mustafa` : "Case Study · Waniya Mustafa",
    description: item?.description,
  };
}

export function generateStaticParams() {
  return PORTFOLIO_DATA.case_studies.items.map((item) => ({ slug: item.slug }));
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = PORTFOLIO_DATA.case_studies.items.find((p) => p.slug === slug);

  if (!item) notFound();

  const otherProjects = PORTFOLIO_DATA.case_studies.items
    .filter((p) => p.slug !== item.slug)
    .slice(0, 2);

  const resultCols =
    item.story.result.facts.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3";

  return (
    <>
      <div className="ca-grid px-4 pb-24 pt-10 sm:px-8 sm:pt-14 lg:px-20">
        {/* Back Link & Project Badge */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/case-studies"
            className="ca-mono inline-flex items-center gap-2 border-b-2 border-[var(--ca-ink)] pb-1 text-xs font-bold uppercase tracking-widest text-[var(--ca-ink)] transition-transform hover:-translate-x-0.5 sm:text-sm"
          >
            ← All Case Studies
          </Link>

          <span
            className="ca-mono inline-flex items-center gap-2.5 border-2 border-[var(--ca-ink)] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-[3px_3px_0_var(--ca-ink)]"
            style={{ backgroundColor: item.color }}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-white" />
            Project {item.num}
          </span>
        </div>

        {/* Top Header + Fact Stickers */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_auto] lg:items-start lg:gap-12">
          <div>
            <h1 className="ca-display text-4xl uppercase leading-[0.94] tracking-tight text-[var(--ca-ink)] sm:text-6xl lg:text-7xl xl:text-8xl">
              {item.title}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--ca-ink)]/80 sm:text-xl">
              {item.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5 sm:gap-3">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="ca-mono border border-[var(--ca-ink)]/15 bg-white px-4 pb-2 pt-2.5 text-xs font-bold uppercase tracking-wide text-[var(--ca-ink)] [clip-path:polygon(0_28%,12%_0,100%_0,100%_100%,0_100%)] sm:px-5 sm:text-base"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Live Demo & GitHub Action Badges */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {item.demoUrl && (
                <a
                  href={item.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ca-mono inline-flex items-center gap-2 border-2 border-[var(--ca-ink)] bg-[var(--ca-yellow)] px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-[var(--ca-ink)] shadow-[4px_4px_0_var(--ca-ink)] transition-transform duration-200 hover:-translate-y-0.5 sm:text-sm"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                  Live Interactive Demo ↗
                </a>
              )}

              {item.repoUrl && (
                <a
                  href={item.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ca-mono inline-flex items-center gap-2 border-2 border-[var(--ca-ink)] bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-[var(--ca-ink)] shadow-[4px_4px_0_var(--ca-ink)] transition-transform duration-200 hover:-translate-y-0.5 sm:text-sm"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  GitHub Code ↗
                </a>
              )}
            </div>
          </div>

          {/* Torn-Paper Fact Stickers */}
          <div className="grid max-w-lg grid-cols-1 gap-5 sm:grid-cols-2 lg:w-[28rem] lg:pt-2">
            {item.facts.map((fact, idx) => (
              <div key={fact.label} className={`relative ${STICKER_ROTATIONS[idx % 4]}`}>
                <span
                  aria-hidden="true"
                  className={`absolute -top-2 z-10 h-5 w-14 bg-white/65 shadow-[0_1px_3px_rgba(17,18,18,0.15)] ${
                    idx % 2 === 0 ? "-left-3 -rotate-[36deg]" : "-right-3 rotate-[36deg]"
                  }`}
                />
                <div
                  className="px-6 py-5 [filter:drop-shadow(2px_4px_5px_rgba(17,18,18,0.16))]"
                  style={{
                    backgroundColor: STICKER_COLORS[idx % STICKER_COLORS.length],
                    clipPath: TORN_CLIPS[idx % TORN_CLIPS.length],
                  }}
                >
                  <p className="ca-mono text-xs font-bold uppercase tracking-widest text-[var(--ca-ink)] sm:text-sm">
                    {fact.label}
                  </p>
                  <p className="mt-1 text-base font-medium text-[var(--ca-ink)]/90">{fact.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Image */}
        <div className="mx-auto mt-10 max-w-4xl">
          <TapedFrame
            src={item.heroImage}
            alt={item.title}
            sizes="(max-width: 1024px) 100vw, 896px"
            accentColor={item.color}
            label={`PROJECT ${item.num} · OVERVIEW`}
            priority
          />
        </div>

        {/* 01 / The Challenge */}
        <section className="mt-20 sm:mt-28">
          <div className="mx-auto max-w-3xl">
            <span className="ca-hand inline-block -rotate-1 bg-[var(--ca-yellow-soft)] px-4 py-1 text-3xl text-[var(--ca-ink)] shadow-sm sm:text-4xl">
              01. the challenge
            </span>
            <div className="mt-6 flex flex-col gap-5">
              {item.story.problem.description.split("\n\n").map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-[var(--ca-ink)]/85 sm:text-lg">
                  {p}
                </p>
              ))}
            </div>
          </div>

          {item.story.problem.media.length > 0 && (
            <div
              className={`mx-auto mt-8 grid grid-cols-1 gap-6 sm:mt-10 sm:gap-8 ${
                item.story.problem.media.length > 1
                  ? "max-w-5xl sm:grid-cols-2"
                  : "max-w-3xl"
              }`}
            >
              {item.story.problem.media.map((src, i) => (
                <TapedFrame
                  key={src}
                  src={src}
                  alt={`${item.title}: the challenge ${i + 1}`}
                  sizes={
                    item.story.problem.media.length > 1
                      ? "(max-width: 640px) 100vw, 480px"
                      : "(max-width: 768px) 100vw, 768px"
                  }
                  accentColor={item.color}
                  label={`CHALLENGE · 0${i + 1}`}
                />
              ))}
            </div>
          )}
        </section>

        {/* 02 / My Approach */}
        <section className="mt-20 sm:mt-28">
          <div className="mx-auto max-w-3xl">
            <span className="ca-hand inline-block rotate-1 bg-[var(--ca-mint)] px-4 py-1 text-3xl text-[var(--ca-ink)] shadow-sm sm:text-4xl">
              02. my approach
            </span>
            <div className="mt-6 flex flex-col gap-5">
              {item.story.solution.description.split("\n\n").map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-[var(--ca-ink)]/85 sm:text-lg">
                  {p}
                </p>
              ))}
            </div>
          </div>

          {item.story.solution.media.length > 0 && (
            <div
              className={`mx-auto mt-8 grid grid-cols-1 gap-6 sm:mt-10 sm:gap-8 ${
                item.story.solution.media.length > 1
                  ? "max-w-5xl sm:grid-cols-2"
                  : "max-w-3xl"
              }`}
            >
              {item.story.solution.media.map((src, i) => (
                <TapedFrame
                  key={src}
                  src={src}
                  alt={`${item.title}: my approach ${i + 1}`}
                  sizes={
                    item.story.solution.media.length > 1
                      ? "(max-width: 640px) 100vw, 480px"
                      : "(max-width: 768px) 100vw, 768px"
                  }
                  accentColor={item.color}
                  label={`APPROACH · 0${i + 1}`}
                />
              ))}
            </div>
          )}
        </section>

        {/* 03 / The Results */}
        <section className="mt-20 sm:mt-28">
          <div className="mx-auto max-w-3xl">
            <span className="ca-hand inline-block -rotate-1 bg-[var(--ca-cyan)] px-4 py-1 text-3xl text-[var(--ca-ink)] shadow-sm sm:text-4xl">
              03. the results
            </span>
            <div className="mt-6 flex flex-col gap-5">
              {item.story.result.description.split("\n\n").map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-[var(--ca-ink)]/85 sm:text-lg">
                  {p}
                </p>
              ))}
            </div>

            <div className={`mt-10 grid grid-cols-1 gap-5 ${resultCols}`}>
              {item.story.result.facts.map((fact, idx) => (
                <div
                  key={fact.label}
                  className={`p-5 [filter:drop-shadow(2px_4px_5px_rgba(17,18,18,0.14))] ${
                    STICKER_ROTATIONS[idx % 4]
                  }`}
                  style={{
                    backgroundColor: STICKER_COLORS[idx % STICKER_COLORS.length],
                    clipPath: TORN_CLIPS[idx % TORN_CLIPS.length],
                  }}
                >
                  <p className="text-4xl font-bold leading-tight tracking-tight text-[var(--ca-ink)] sm:text-5xl">
                    {fact.value}
                  </p>
                  {fact.desc && <p className="mt-1 text-xs text-[var(--ca-ink)]/75">{fact.desc}</p>}
                  <p className="ca-mono mt-3 text-[11px] font-bold uppercase tracking-widest text-[var(--ca-ink)]/85">
                    {fact.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {item.story.result.media.length > 0 && (
            <div
              className={`mx-auto mt-8 grid grid-cols-1 gap-6 sm:mt-10 sm:gap-8 ${
                item.story.result.media.length > 1
                  ? "max-w-5xl sm:grid-cols-2"
                  : "max-w-3xl"
              }`}
            >
              {item.story.result.media.map((src, i) => (
                <TapedFrame
                  key={src}
                  src={src}
                  alt={`${item.title}: the results ${i + 1}`}
                  sizes={
                    item.story.result.media.length > 1
                      ? "(max-width: 640px) 100vw, 480px"
                      : "(max-width: 768px) 100vw, 768px"
                  }
                  accentColor={item.color}
                  label={`RESULTS · 0${i + 1}`}
                />
              ))}
            </div>
          )}
        </section>

        {/* More Projects */}
        <div className="mt-24 sm:mt-32">
          <p className="ca-hand text-3xl text-[var(--ca-ink)] sm:text-4xl">more projects</p>

          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2 sm:gap-y-20">
            {otherProjects.map((o, idx) => (
              <Reveal
                key={o.slug}
                delay={idx * 0.08}
                initialStyle={{ opacity: 0, transform: "translateY(28px)" }}
              >
                <Link className="group block" href={`/case-studies/${o.slug}`}>
                  <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1.5">
                    <div className="flex">
                      <span
                        className="ca-mono inline-flex items-center gap-2.5 border-2 border-b-0 border-[var(--ca-ink)] py-3.5 pl-6 pr-16 text-xs font-bold uppercase tracking-[0.2em] text-white [clip-path:polygon(0_0,calc(100%-44px)_0,100%_100%,0_100%)] sm:gap-3.5 sm:py-5 sm:pl-8 sm:pr-24 sm:text-sm sm:[clip-path:polygon(0_0,calc(100%-64px)_0,100%_100%,0_100%)]"
                        style={{ backgroundColor: o.color }}
                      >
                        <span className="h-3 w-3 rounded-full bg-white" />
                        Project {o.num}
                      </span>
                    </div>

                    <div
                      className="border-2 border-[var(--ca-ink)] p-4 shadow-[6px_8px_0_var(--ca-ink)] transition-shadow duration-300 group-hover:shadow-[9px_12px_0_var(--ca-ink)] sm:p-5"
                      style={{ backgroundColor: o.color }}
                    >
                      <div className="relative overflow-hidden border-2 border-[var(--ca-ink)] bg-white">
                        <div className="transition-transform duration-500 ease-out group-hover:scale-[1.05]">
                          <div className="relative aspect-[16/9] w-full overflow-hidden">
                            <Image
                              src={o.heroImage}
                              alt={o.title}
                              fill
                              sizes="(max-width: 640px) 100vw, 800px"
                              className="object-cover"
                            />
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-28 w-28 -translate-x-1/2 -translate-y-1/2 scale-50 items-center justify-center rounded-full opacity-0 transition-[opacity,transform] duration-300 ease-out [backdrop-filter:invert(1)] group-hover:scale-100 group-hover:opacity-100 lg:flex"
                        >
                          <span className="ca-mono text-sm font-bold uppercase tracking-widest text-[var(--ca-ink)]">
                            See
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-7 text-center">
                    <h2 className="text-2xl font-semibold tracking-tight text-[var(--ca-ink)] sm:text-4xl">
                      {o.title}
                    </h2>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[var(--ca-ink)]/75 sm:text-base">
                      {o.description}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <ContactSection surfaceClass="ca-grid" />
    </>
  );
}

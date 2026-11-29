import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/data/portfolio";

export default function ProjectCard({ item }: { item: CaseStudy }) {
  const tabClip =
    item.tabShape === "first"
      ? "pl-4 [clip-path:polygon(0_0,calc(100%-36px)_0,100%_100%,0_100%)] sm:pl-9 sm:[clip-path:polygon(0_0,calc(100%-72px)_0,100%_100%,0_100%)]"
      : "pl-12 [clip-path:polygon(36px_0,calc(100%-36px)_0,100%_100%,0_100%)] sm:pl-[6.25rem] sm:[clip-path:polygon(72px_0,calc(100%-72px)_0,100%_100%,0_100%)]";

  const isDark = Boolean(item.darkText);
  const textMain = isDark ? "text-[var(--ca-ink)]" : "text-white";
  const textBody = isDark ? "text-[var(--ca-ink)]" : "text-white";
  const dotBg = isDark ? "bg-[var(--ca-ink)]" : "bg-white";
  const borderAccent = isDark ? "border-[var(--ca-ink)]" : "border-white";
  const topBorder = isDark ? "border-[var(--ca-ink)]/20" : "border-white/25";
  const frameBorder = isDark ? "border-[var(--ca-ink)]/30" : "border-white/80";

  return (
    <article className="group/card lg:sticky lg:top-20">
      {/* Staggered Folder Tab */}
      <div className="flex max-w-full overflow-hidden" style={{ marginLeft: item.tabOffset }}>
        <span
          className={`ca-mono inline-flex items-center gap-2 py-3 pr-11 text-xs font-bold uppercase tracking-[0.18em] shadow-[0_-3px_10px_rgba(25,21,16,0.08)] sm:gap-3 sm:py-4 sm:pr-24 sm:text-sm sm:tracking-[0.2em] ${textMain} ${tabClip}`}
          style={{ backgroundColor: item.color }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3 sm:h-4 sm:w-4" aria-hidden="true">
            <path d="M12 2c1 5 4 8 9 9-5 1-8 4-9 9-1-5-4-8-9-9 5-1 8-4 9-9Z" />
          </svg>
          Project {item.num}
        </span>
      </div>

      {/* Folder Body */}
      <div
        className={`grid grid-cols-1 gap-8 border-t-2 p-6 shadow-[0_-8px_24px_rgba(25,21,16,0.12)] sm:p-9 lg:grid-cols-[0.95fr_1.15fr] lg:items-center lg:gap-10 lg:p-12 ${topBorder}`}
        style={{ backgroundColor: item.color }}
      >
        {/* Left Column: Info */}
        <div className="flex flex-col">
          <span
            className={`ca-mono inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] sm:gap-3 sm:text-sm sm:tracking-[0.2em] ${textMain}`}
          >
            <span className={`h-2.5 w-2.5 shrink-0 rounded-full sm:h-3 sm:w-3 ${dotBg}`} />
            {item.facts[0]?.value}
          </span>

          <h2
            className={`mt-4 text-2xl font-semibold leading-[1.1] tracking-tight sm:text-4xl xl:text-[2.75rem] ${textMain}`}
          >
            {item.title}
          </h2>

          <p className={`mt-4 max-w-lg text-sm leading-relaxed sm:text-base ${textBody}`}>
            {item.description}
          </p>

          <Link
            href={`/case-studies/${item.slug}`}
            className={`group/link ca-mono mt-6 inline-flex items-center gap-2.5 self-start border-b-2 pb-1 text-xs font-bold uppercase tracking-[0.2em] transition-opacity hover:opacity-80 sm:text-sm ${textMain} ${borderAccent}`}
          >
            View project
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1 group-hover/link:-translate-y-0.5"
              aria-hidden="true"
            >
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </Link>

          <div className="mt-8 flex flex-wrap gap-2 sm:gap-2.5 lg:mt-10">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="ca-mono bg-white px-3 pb-1.5 pt-2 text-xs font-bold uppercase tracking-wide text-[var(--ca-ink)] [clip-path:polygon(0_28%,12%_0,100%_0,100%_100%,0_100%)] sm:px-4 sm:pb-2 sm:pt-2.5 sm:text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column: Large Taped Preview */}
        <div>
          <Link href={`/case-studies/${item.slug}`} className="relative block">
            <span
              aria-hidden="true"
              className="absolute -left-3 -top-2.5 z-10 h-5 w-16 -rotate-[9deg] bg-white/60 shadow-[0_1px_3px_rgba(17,18,18,0.12)] sm:-left-5 sm:-top-3 sm:h-6 sm:w-24"
            />
            <span
              aria-hidden="true"
              className="absolute -right-3 -top-2.5 z-10 h-5 w-16 rotate-[9deg] bg-white/60 shadow-[0_1px_3px_rgba(17,18,18,0.12)] sm:-right-5 sm:-top-3 sm:h-6 sm:w-24"
            />
            <div
              className={`relative aspect-[16/10] w-full overflow-hidden border-2 bg-[var(--ca-surface)] shadow-[0_8px_20px_rgba(17,18,18,0.14)] ${frameBorder}`}
            >
              <Image
                src={item.heroImage}
                alt={item.title}
                fill
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover transition-transform duration-500 ease-out group-hover/card:scale-[1.03]"
              />
            </div>
          </Link>
        </div>
      </div>
    </article>
  );
}
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { CaseStudy } from "@/data/portfolio";

export default function ProjectCard({ item }: { item: CaseStudy }) {
  const tabClip =
    item.tabShape === "first"
      ? "pl-5 [clip-path:polygon(0_0,calc(100%-44px)_0,100%_100%,0_100%)] sm:pl-9 sm:[clip-path:polygon(0_0,calc(100%-76px)_0,100%_100%,0_100%)]"
      : "pl-16 [clip-path:polygon(44px_0,calc(100%-44px)_0,100%_100%,0_100%)] sm:pl-[6.75rem] sm:[clip-path:polygon(76px_0,calc(100%-76px)_0,100%_100%,0_100%)]";

  return (
    <article className="lg:sticky lg:top-28">
      <div
        className="project-tab-offset flex"
        style={{ "--project-tab-offset": item.tabOffset } as CSSProperties}
      >
        <span
          className={`ca-mono inline-flex items-center gap-2 py-3.5 pr-14 text-xs font-bold uppercase tracking-[0.2em] text-white sm:gap-3.5 sm:py-6 sm:pr-28 sm:text-base ${tabClip}`}
          style={{ backgroundColor: item.color }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3 sm:h-4 sm:w-4" aria-hidden="true">
            <path d="M12 2c1 5 4 8 9 9-5 1-8 4-9 9-1-5-4-8-9-9 5-1 8-4 9-9Z" />
          </svg>
          Project {item.num}
        </span>
      </div>

      <div
        className="grid grid-cols-1 gap-6 p-6 sm:p-10 lg:min-h-[calc(100vh-14rem)] lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:p-14"
        style={{ backgroundColor: item.color }}
      >
        <div className="flex flex-col">
          <span className="ca-mono inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-white">
            <span className="h-3 w-3 rounded-full bg-white" />
          </span>

          <h2 className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl xl:text-7xl">
            {item.title}
          </h2>

          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/90">{item.description}</p>

          <Link
            href={`/case-studies/${item.slug}`}
            className="ca-mono mt-8 inline-flex items-center gap-2.5 self-start border-b-2 border-white pb-1 text-sm font-bold uppercase tracking-[0.2em] text-white transition-transform hover:translate-x-1"
          >
            View project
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
          </Link>

          <div className="mt-auto flex flex-wrap gap-2.5 pt-12">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="ca-mono bg-white px-4 pb-2 pt-2.5 text-base font-bold uppercase tracking-wide text-[var(--ca-ink)] [clip-path:polygon(0_28%,12%_0,100%_0,100%_100%,0_100%)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:self-center">
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-5 -top-3 z-10 h-6 w-24 -rotate-[9deg] bg-white/55 shadow-[0_1px_3px_rgba(17,18,18,0.15)]"
            />
            <span
              aria-hidden="true"
              className="absolute -right-5 -top-3 z-10 h-6 w-24 rotate-[9deg] bg-white/55 shadow-[0_1px_3px_rgba(17,18,18,0.15)]"
            />
            <div className="relative aspect-square w-full overflow-hidden border-4 border-white bg-[var(--ca-surface)] lg:aspect-auto lg:h-[calc(100vh-21rem)]">
              <Image
                src={item.heroImage}
                alt={item.title}
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
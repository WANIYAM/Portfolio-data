import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Reveal, SplitChars } from "@/components/Reveal";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Case Studies · Waniya Mustafa",
};

export default function CaseStudiesPage() {
  return (
    <>
      <div className="ca-grid px-4 pb-24 pt-14 sm:px-8 sm:pt-20 lg:px-20">
        <div className="mb-14 sm:mb-16">
          <p className="ca-hand text-2xl text-[var(--ca-ink)] sm:text-3xl">
            {PORTFOLIO_DATA.case_studies.label}
          </p>
          <span className="mt-3 inline-block">
            <span className="ca-display inline-block text-5xl leading-[0.92] tracking-tight text-[var(--ca-ink)] sm:text-8xl md:text-9xl xl:text-[12rem]">
              <SplitChars text={PORTFOLIO_DATA.case_studies.title} translateY="0.5em" />
            </span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2 sm:gap-y-20">
          {PORTFOLIO_DATA.case_studies.items.map((item, idx) => (
            <Reveal
              key={item.slug}
              delay={idx * 0.08}
              initialStyle={{ opacity: 0, transform: "translateY(28px)" }}
            >
              <Link className="group block" href={`/case-studies/${item.slug}`}>
                <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1.5">
                  {/* Colored Folder Tab */}
                  <div className="flex">
                    <span
                      className="ca-mono inline-flex items-center gap-2.5 border-2 border-b-0 border-[var(--ca-ink)] py-3.5 pl-6 pr-16 text-xs font-bold uppercase tracking-[0.2em] text-white [clip-path:polygon(0_0,calc(100%-44px)_0,100%_100%,0_100%)] sm:gap-3.5 sm:py-5 sm:pl-8 sm:pr-24 sm:text-sm sm:[clip-path:polygon(0_0,calc(100%-64px)_0,100%_100%,0_100%)]"
                      style={{ backgroundColor: item.color }}
                    >
                      <span className="h-3 w-3 rounded-full bg-white" />
                      Project {item.num}
                    </span>
                  </div>

                  {/* Colored Folder Frame */}
                  <div
                    className="border-2 border-[var(--ca-ink)] p-4 shadow-[6px_8px_0_var(--ca-ink)] transition-shadow duration-300 group-hover:shadow-[9px_12px_0_var(--ca-ink)] sm:p-5"
                    style={{ backgroundColor: item.color }}
                  >
                    <div className="relative overflow-hidden border-2 border-[var(--ca-ink)] bg-white">
                      <div className="transition-transform duration-500 ease-out group-hover:scale-[1.05]">
                        <div className="relative aspect-[16/9] w-full overflow-hidden">
                          <Image
                            src={item.heroImage}
                            alt={item.title}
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

                {/* Title, Summary & Tags */}
                <div className="pt-7 text-center">
                  <h2 className="text-2xl font-semibold tracking-tight text-[var(--ca-ink)] sm:text-4xl">
                    {item.title}
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[var(--ca-ink)]/75 sm:text-base">
                    {item.description}
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="ca-mono border border-[var(--ca-ink)]/20 bg-white px-3 py-1 text-xs font-bold uppercase tracking-wide text-[var(--ca-ink)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>

      <ContactSection surfaceClass="ca-grid" />
    </>
  );
}
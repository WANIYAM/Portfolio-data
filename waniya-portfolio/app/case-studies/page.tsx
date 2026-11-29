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
        <div className="mb-16">
          <p className="ca-hand text-2xl text-[var(--ca-ink)]">
            {PORTFOLIO_DATA.case_studies.label}
          </p>
          <span className="mt-3 inline-block">
            <span className="ca-display inline-block max-w-full text-[clamp(3rem,15vw,12rem)] leading-[0.92] tracking-tight text-[var(--ca-ink)] sm:text-9xl xl:text-[12rem]">
              <SplitChars text={PORTFOLIO_DATA.case_studies.title} translateY="0.5em" />
            </span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-20 sm:grid-cols-2">
          {PORTFOLIO_DATA.case_studies.items.map((item, idx) => (
            <Reveal
              key={item.slug}
              delay={idx * 0.08}
              initialStyle={{ opacity: 0, transform: "translateY(28px)" }}
            >
              <Link className="group block" href={`/case-studies/${item.slug}`}>
                <div className="flex">
                  <span className="ca-mono inline-flex items-center gap-2.5 bg-[var(--ca-chrome)] py-3 pl-4 pr-11 text-xs font-bold uppercase tracking-[0.18em] text-[var(--ca-ink)] transition-colors duration-700 ease-in-out [clip-path:polygon(0_0,calc(100%-36px)_0,100%_100%,0_100%)] group-hover:bg-[var(--ca-ink)] group-hover:text-white sm:gap-3.5 sm:py-6 sm:pl-9 sm:pr-28 sm:text-base sm:tracking-[0.2em] sm:[clip-path:polygon(0_0,calc(100%-76px)_0,100%_100%,0_100%)]">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--ca-ink)] transition-colors duration-700 ease-in-out group-hover:bg-white sm:h-3.5 sm:w-3.5" />
                  </span>
                </div>

                <div className="bg-[var(--ca-chrome)] p-5 transition-colors duration-700 ease-in-out group-hover:bg-[var(--ca-ink)]">
                  <div className="relative overflow-hidden">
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

                <div className="pt-7 text-center">
                  <h2 className="text-3xl font-semibold tracking-tight text-[var(--ca-ink)] sm:text-4xl">
                    {item.title}
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-[var(--ca-ink)]/70">
                    {item.description}
                  </p>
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
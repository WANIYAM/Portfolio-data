import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import ContactSection from "@/components/ContactSection";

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

function TapedFrame({
  src,
  alt,
  heightClass,
  sizes,
  priority = false,
}: {
  src: string;
  alt: string;
  heightClass: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className="relative">
      <span
        aria-hidden="true"
        className="absolute -left-5 -top-3 z-10 h-6 w-24 -rotate-[9deg] bg-white/55 shadow-[0_1px_3px_rgba(17,18,18,0.15)]"
      />
      <span
        aria-hidden="true"
        className="absolute -right-5 -top-3 z-10 h-6 w-24 rotate-[9deg] bg-white/55 shadow-[0_1px_3px_rgba(17,18,18,0.15)]"
      />
      <div
        className={`relative w-full overflow-hidden border-4 bg-[var(--ca-surface)] ${heightClass}`}
        style={{ borderColor: "var(--ca-ink)" }}
      >
        <div className="relative h-full w-full overflow-hidden">
          <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
        </div>
      </div>
    </div>
  );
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

  return (
    <>
      <div className="ca-grid px-4 pb-24 pt-14 sm:px-8 sm:pt-20 lg:px-20">
        {/* Top Header + Fact Stickers */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-10">
          <div>
            <span className="ca-mono inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-[var(--ca-ink)]">
              <span className="h-3.5 w-3.5 rounded-full bg-[var(--ca-ink)]" />
            </span>

            <h1 className="ca-display mt-4 max-w-full break-words uppercase leading-[0.92] tracking-tight text-[var(--ca-ink)] [font-size:clamp(2.75rem,9vw,11rem)]">
              {item.title}
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[var(--ca-ink)]/75 sm:text-xl">
              {item.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="ca-mono bg-[var(--ca-chrome)] px-3.5 pb-2 pt-2.5 text-sm font-bold uppercase tracking-wide text-[var(--ca-ink)] [clip-path:polygon(0_28%,12%_0,100%_0,100%_100%,0_100%)] sm:px-5 sm:pb-2.5 sm:pt-3 sm:text-xl"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Torn-Paper Fact Stickers */}
          <div className="grid max-w-lg grid-cols-2 gap-5 lg:w-[32rem] lg:pt-8">
            {item.facts.map((fact, idx) => (
              <div key={fact.label} className={`relative ${STICKER_ROTATIONS[idx % 4]}`}>
                <span
                  aria-hidden="true"
                  className={`absolute -top-2 z-10 h-5 w-14 bg-white/60 shadow-[0_1px_3px_rgba(17,18,18,0.15)] ${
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
                  <p className="ca-mono text-sm font-bold uppercase tracking-widest text-[var(--ca-ink)]">
                    {fact.label}
                  </p>
                  <p className="mt-1 text-base text-[var(--ca-ink)]/85">{fact.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Image */}
        <div className="mt-12">
          <TapedFrame
            src={item.heroImage}
            alt={item.title}
            heightClass="h-[50vh] sm:h-[70vh] lg:h-[85vh]"
            sizes="100vw"
            priority
          />
        </div>

        {/* The Challenge */}
        <section className="mt-20 sm:mt-28">
          <div className="mx-auto max-w-3xl">
            <p className="ca-hand text-3xl text-[var(--ca-ink)] sm:text-4xl">the challenge</p>
            <div className="mt-6 flex flex-col gap-6">
              {item.story.problem.description.split("\n\n").map((p, i) => (
                <p key={i} className="text-lg leading-relaxed text-[var(--ca-ink)]/85">
                  {p}
                </p>
              ))}
            </div>
          </div>

          {item.story.problem.media.length > 0 && (
            <div
              className={`mt-12 grid grid-cols-1 gap-4 sm:gap-8 ${
                item.story.problem.media.length > 1 ? "sm:grid-cols-2" : ""
              }`}
            >
              {item.story.problem.media.map((src, i) => (
                <TapedFrame
                  key={src}
                  src={src}
                  alt={`${item.title}: the challenge ${i + 1}`}
                  heightClass={
                    item.story.problem.media.length > 1
                      ? "h-[32vh] sm:h-[45vh] lg:h-[60vh]"
                      : "h-[50vh] sm:h-[70vh] lg:h-[85vh]"
                  }
                  sizes={item.story.problem.media.length > 1 ? "(max-width: 640px) 100vw, 50vw" : "100vw"}
                />
              ))}
            </div>
          )}
        </section>

        {/* My Approach */}
        <section className="mt-20 sm:mt-28">
          <div className="mx-auto max-w-3xl">
            <p className="ca-hand text-3xl text-[var(--ca-ink)] sm:text-4xl">my approach</p>
            <div className="mt-6 flex flex-col gap-6">
              {item.story.solution.description.split("\n\n").map((p, i) => (
                <p key={i} className="text-lg leading-relaxed text-[var(--ca-ink)]/85">
                  {p}
                </p>
              ))}
            </div>
          </div>

          {item.story.solution.media.length > 0 && (
            <div
              className={`mt-12 grid grid-cols-1 gap-4 sm:gap-8 ${
                item.story.solution.media.length > 1 ? "sm:grid-cols-2" : ""
              }`}
            >
              {item.story.solution.media.map((src, i) => (
                <TapedFrame
                  key={src}
                  src={src}
                  alt={`${item.title}: my approach ${i + 1}`}
                  heightClass={
                    item.story.solution.media.length > 1
                      ? "h-[32vh] sm:h-[45vh] lg:h-[60vh]"
                      : "h-[50vh] sm:h-[70vh] lg:h-[85vh]"
                  }
                  sizes={item.story.solution.media.length > 1 ? "(max-width: 640px) 100vw, 50vw" : "100vw"}
                />
              ))}
            </div>
          )}
        </section>

        {/* The Results */}
        <section className="mt-20 sm:mt-28">
          <div className="mx-auto max-w-3xl">
            <p className="ca-hand text-3xl text-[var(--ca-ink)] sm:text-4xl">the results</p>
            <div className="mt-6 flex flex-col gap-6">
              {item.story.result.description.split("\n\n").map((p, i) => (
                <p key={i} className="text-lg leading-relaxed text-[var(--ca-ink)]/85">
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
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
                  <p className="text-5xl font-bold leading-tight tracking-tight text-[var(--ca-ink)]">
                    {fact.value}
                  </p>
                  {fact.desc && <p className="mt-1 text-xs text-[var(--ca-ink)]/70">{fact.desc}</p>}
                  <p className="ca-mono mt-3 text-[11px] font-bold uppercase tracking-widest text-[var(--ca-ink)]/80">
                    {fact.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {item.story.result.media.length > 0 && (
            <div
              className={`mt-12 grid grid-cols-1 gap-4 sm:gap-8 ${
                item.story.result.media.length > 1 ? "sm:grid-cols-2" : ""
              }`}
            >
              {item.story.result.media.map((src, i) => (
                <TapedFrame
                  key={src}
                  src={src}
                  alt={`${item.title}: the results ${i + 1}`}
                  heightClass={
                    item.story.result.media.length > 1
                      ? "h-[32vh] sm:h-[45vh] lg:h-[60vh]"
                      : "h-[50vh] sm:h-[70vh] lg:h-[85vh]"
                  }
                  sizes={item.story.result.media.length > 1 ? "(max-width: 640px) 100vw, 50vw" : "100vw"}
                />
              ))}
            </div>
          )}
        </section>

        {/* More Projects */}
        <div className="mt-24 sm:mt-32">
          <p className="ca-hand text-3xl text-[var(--ca-ink)] sm:text-4xl">more projects</p>

          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-20 sm:grid-cols-2">
            {otherProjects.map((o, idx) => (
              <Reveal
                key={o.slug}
                delay={idx * 0.08}
                initialStyle={{ opacity: 0, transform: "translateY(28px)" }}
              >
                <Link className="group block" href={`/case-studies/${o.slug}`}>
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

                  <div className="pt-7 text-center">
                    <h2 className="text-3xl font-semibold tracking-tight text-[var(--ca-ink)] sm:text-4xl">
                      {o.title}
                    </h2>
                    <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-[var(--ca-ink)]/70">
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
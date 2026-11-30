"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function TapedFrame({
  src,
  alt,
  sizes,
  accentColor = "var(--ca-blue)",
  label = "PREVIEW",
  priority = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  accentColor?: string;
  label?: string;
  priority?: boolean;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Zoom image: ${alt}`}
        className="group relative block w-full cursor-zoom-in text-left"
      >
        {/* Visible Masking Tapes */}
        <span
          aria-hidden="true"
          className="absolute -left-3 -top-2.5 z-10 h-5 w-16 -rotate-[12deg] bg-[var(--ca-cyan)]/85 shadow-[0_1px_4px_rgba(17,18,18,0.2)] sm:-left-4 sm:-top-3 sm:h-6 sm:w-24"
        />
        <span
          aria-hidden="true"
          className="absolute -right-3 -top-2.5 z-10 h-5 w-16 rotate-[12deg] bg-[var(--ca-yellow-soft)]/90 shadow-[0_1px_4px_rgba(17,18,18,0.2)] sm:-right-4 sm:-top-3 sm:h-6 sm:w-24"
        />

        {/* Colored Cardstock Mat */}
        <div
          className="border-[3px] border-[var(--ca-ink)] p-2.5 shadow-[6px_8px_0_var(--ca-ink)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[9px_12px_0_var(--ca-ink)] sm:p-4"
          style={{ backgroundColor: accentColor }}
        >
          {/* Mini Frame Header Bar */}
          <div className="mb-2.5 flex items-center justify-between gap-2 text-white">
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full border border-[var(--ca-ink)] bg-[var(--ca-yellow)]" />
                <span className="h-2.5 w-2.5 rounded-full border border-[var(--ca-ink)] bg-[var(--ca-magenta)]" />
                <span className="h-2.5 w-2.5 rounded-full border border-[var(--ca-ink)] bg-[var(--ca-mint)]" />
              </span>
              <span className="ca-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white/95 sm:text-xs">
                {label}
              </span>
            </div>

            <span className="ca-mono rounded-sm border border-[var(--ca-ink)] bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[var(--ca-ink)] transition-transform duration-200 group-hover:scale-105">
              Zoom ↗
            </span>
          </div>

          {/* Inner Crisp Image Window */}
          <div className="border-2 border-[var(--ca-ink)] bg-white p-1 sm:p-1.5">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--ca-surface)]">
              <Image
                src={src}
                alt={alt}
                fill
                priority={priority}
                sizes={sizes}
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </button>

      {/* Lightbox Modal */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[90] flex cursor-zoom-out items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
        >
          <div className="relative h-[85vh] w-full max-w-6xl">
            <Image src={src} alt={alt} fill sizes="100vw" className="object-contain" />
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="ca-mono fixed right-4 top-4 border-2 border-[var(--ca-ink)] bg-[var(--ca-yellow)] px-4 py-2 text-xs font-bold uppercase tracking-widest text-[var(--ca-ink)] shadow-[3px_3px_0_var(--ca-ink)]"
          >
            Close (Esc)
          </button>
        </div>
      )}
    </>
  );
}

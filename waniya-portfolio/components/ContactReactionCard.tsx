"use client";

import { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function ContactReactionCard() {
  const [count, setCount] = useState(PORTFOLIO_DATA.contact.comment.reactions);

  return (
    <div className="relative w-full max-w-sm -rotate-2 bg-[var(--ca-cyan)] p-5 pt-6 shadow-[2px_6px_18px_rgba(17,18,18,0.22)]">
      <span
        aria-hidden="true"
        className="absolute -left-4 -top-2 z-10 h-5 w-16 -rotate-[38deg] bg-[var(--ca-yellow-soft)]/70 shadow-[0_1px_3px_rgba(17,18,18,0.15)]"
      />
      <span
        aria-hidden="true"
        className="absolute -right-4 -top-2 z-10 h-5 w-16 rotate-[38deg] bg-[var(--ca-pink-soft)]/70 shadow-[0_1px_3px_rgba(17,18,18,0.15)]"
      />
      <div className="flex items-start gap-3">
        <span className="h-10 w-10 shrink-0 overflow-hidden rounded-full">
          <img
            src={PORTFOLIO_DATA.contact.comment.avatar}
            alt={PORTFOLIO_DATA.contact.comment.author}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </span>
        <div>
          <p className="font-semibold text-[var(--ca-ink)]">{PORTFOLIO_DATA.contact.comment.author}</p>
          <p className="mt-1 text-sm leading-relaxed text-[var(--ca-ink)]/75">
            {PORTFOLIO_DATA.contact.comment.note}
          </p>
          <button
            type="button"
            onClick={() => setCount((c) => c + 1)}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-[var(--ca-blue)] bg-white/40 px-2.5 py-1 text-xs font-bold text-[var(--ca-ink)] transition hover:bg-white/80"
          >
            <svg
              viewBox="0 0 24 24"
              fill="var(--ca-yellow)"
              stroke="var(--ca-ink)"
              strokeWidth="1.5"
              className="h-3.5 w-3.5"
              aria-hidden="true"
            >
              <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
            </svg>
            {count}
          </button>
        </div>
      </div>
    </div>
  );
}
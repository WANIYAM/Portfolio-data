"use client";

import { useEffect, useState } from "react";

export default function SplashOverlay() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 2400);
    return () => clearTimeout(timer);
  }, []);

  if (done) return null;

  const bubble1 = "Oh, hello!".split("");
  const bubble2 = "You found me!".split("");

  return (
    <div
      className="ca-splash ca-grid pointer-events-none fixed inset-0 z-[80] grid place-items-center"
      aria-hidden="true"
    >
      <span className="ca-splash-b1 col-start-1 row-start-1 rounded-2xl rounded-tl-none border-2 border-[var(--ca-ink)] bg-[var(--ca-yellow)] px-4 py-3 text-3xl font-medium leading-[1.1] text-[var(--ca-ink)] sm:text-[2.5rem]">
        {bubble1.map((ch, i) => (
          <span
            key={i}
            className="ca-splash-char inline-block"
            style={{ animationDelay: `${(0.15 + i * 0.045).toFixed(3)}s` }}
          >
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </span>
      <span className="ca-splash-b2 col-start-1 row-start-1 rounded-2xl rounded-tl-none border-2 border-[var(--ca-ink)] bg-[var(--ca-yellow)] px-4 py-3 text-3xl font-medium leading-[1.1] text-[var(--ca-ink)] sm:text-[2.5rem]">
        {bubble2.map((ch, i) => (
          <span
            key={i}
            className="ca-splash-char inline-block"
            style={{ animationDelay: `${(0.95 + i * 0.045).toFixed(3)}s` }}
          >
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </span>
    </div>
  );
}
"use client";

import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";

export function Reveal({
  children,
  className = "",
  initialStyle,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  initialStyle: CSSProperties;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        transition:
          "opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
        transitionDelay: `${delay}s`,
        ...(visible ? { opacity: 1, transform: "none" } : initialStyle),
      }}
    >
      {children}
    </div>
  );
}

export function SplitChars({
  text,
  translateY = "0.5em",
  baseDelay = 0,
}: {
  text: string;
  translateY?: string;
  baseDelay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = text.split(" ");

  return (
    <span ref={ref}>
      <span className="sr-only">{text}</span>
      {words.map((word, wIdx) => (
        <span key={wIdx}>
          <span aria-hidden="true" className="inline-block whitespace-nowrap">
            {word.split("").map((ch, cIdx) => {
              const delay = (baseDelay + (wIdx * 5 + cIdx) * 0.03).toFixed(2);
              return (
                <span
                  key={cIdx}
                  className="inline-block"
                  style={{
                    transition:
                      "opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1), transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                    transitionDelay: `${delay}s`,
                    opacity: visible ? 1 : 0,
                    transform: visible ? "none" : `translateY(${translateY})`,
                  }}
                >
                  {ch}
                </span>
              );
            })}
          </span>{" "}
        </span>
      ))}
    </span>
  );
}
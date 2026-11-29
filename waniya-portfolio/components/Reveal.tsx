"use client";

import { useEffect, useState, type ReactNode, type CSSProperties } from "react";
import { motion } from "framer-motion";

function parseInitial(style: CSSProperties) {
  const result: { opacity: number; y?: number; scale?: number; rotate?: number } = {
    opacity: typeof style.opacity === "number" ? style.opacity : 0,
  };
  const tf = typeof style.transform === "string" ? style.transform : "";

  const yMatch = tf.match(/translateY\(([-\d.]+)px\)/);
  if (yMatch) result.y = parseFloat(yMatch[1]);

  const sMatch = tf.match(/scale\(([-\d.]+)\)/);
  if (sMatch) result.scale = parseFloat(sMatch[1]);

  const rMatch = tf.match(/rotate\(([-\d.]+)deg\)/);
  if (rMatch) result.rotate = parseFloat(rMatch[1]);

  return result;
}

export function Reveal({
  children,
  className = "",
  initialStyle,
  delay = 0,
  duration = 0.6,
  spring = false,
  waitForSplash = false,
}: {
  children: ReactNode;
  className?: string;
  initialStyle: CSSProperties;
  delay?: number;
  duration?: number;
  spring?: boolean;
  waitForSplash?: boolean;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!waitForSplash) return;
    if ((window as Window & { __caSplashDone?: boolean }).__caSplashDone) {
      const frame = window.requestAnimationFrame(() => setReady(true));
      return () => window.cancelAnimationFrame(frame);
    }
    const onEnd = () => setReady(true);
    window.addEventListener("ca:splash-end", onEnd, { once: true });
    const fallback = setTimeout(() => setReady(true), 2350);
    return () => {
      window.removeEventListener("ca:splash-end", onEnd);
      clearTimeout(fallback);
    };
  }, [waitForSplash]);

  const initial = parseInitial(initialStyle);
  const target = { opacity: 1, y: 0, scale: 1, rotate: 0 };
  const transition = spring
    ? { type: "spring" as const, stiffness: 260, damping: 18, mass: 0.9, delay }
    : { duration, ease: [0.22, 1, 0.36, 1] as const, delay };

  if (waitForSplash) {
    return (
      <motion.div
        className={className}
        initial={initial}
        animate={ready ? target : initial}
        transition={transition}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={target}
      viewport={{ once: true, amount: 0.15 }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}

export function SplitChars({
  text,
  translateY = "0.5em",
  baseDelay = 0,
  waitForSplash = false,
}: {
  text: string;
  translateY?: string;
  baseDelay?: number;
  waitForSplash?: boolean;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!waitForSplash) return;
    if ((window as Window & { __caSplashDone?: boolean }).__caSplashDone) {
      const frame = window.requestAnimationFrame(() => setReady(true));
      return () => window.cancelAnimationFrame(frame);
    }
    const onEnd = () => setReady(true);
    window.addEventListener("ca:splash-end", onEnd, { once: true });
    const fallback = setTimeout(() => setReady(true), 2350);
    return () => {
      window.removeEventListener("ca:splash-end", onEnd);
      clearTimeout(fallback);
    };
  }, [waitForSplash]);

  const words = text.split(" ");

  if (waitForSplash) {
    return (
      <span>
        <span className="sr-only">{text}</span>
        {words.map((word, wIdx) => (
          <span key={wIdx}>
            <span aria-hidden="true" className="inline-block whitespace-nowrap">
              {word.split("").map((ch, cIdx) => (
                <motion.span
                  key={cIdx}
                  className="inline-block"
                  initial={{ opacity: 0, y: translateY }}
                  animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: translateY }}
                  transition={{
                    type: "spring",
                    stiffness: 320,
                    damping: 20,
                    delay: baseDelay + (wIdx * 5 + cIdx) * 0.032,
                  }}
                >
                  {ch}
                </motion.span>
              ))}
            </span>{" "}
          </span>
        ))}
      </span>
    );
  }

  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <span className="sr-only">{text}</span>
      {words.map((word, wIdx) => (
        <span key={wIdx}>
          <span aria-hidden="true" className="inline-block whitespace-nowrap">
            {word.split("").map((ch, cIdx) => (
              <motion.span
                key={cIdx}
                className="inline-block"
                variants={{
                  hidden: { opacity: 0, y: translateY },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      type: "spring",
                      stiffness: 320,
                      damping: 20,
                      delay: baseDelay + (wIdx * 5 + cIdx) * 0.03,
                    },
                  },
                }}
              >
                {ch}
              </motion.span>
            ))}
          </span>{" "}
        </span>
      ))}
    </motion.span>
  );
}
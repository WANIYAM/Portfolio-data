"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SplashOverlay() {
  const [show, setShow] = useState(true);
  const [step, setStep] = useState<1 | 2>(1);

  useEffect(() => {
    (window as Window & { __caSplashDone?: boolean }).__caSplashDone = false;

    const toStep2 = setTimeout(() => setStep(2), 900);
    const fadeOut = setTimeout(() => {
      setShow(false);
    }, 1950);
    const triggerHero = setTimeout(() => {
      (window as Window & { __caSplashDone?: boolean }).__caSplashDone = true;
      window.dispatchEvent(new Event("ca:splash-end"));
    }, 2200);

    return () => {
      clearTimeout(toStep2);
      clearTimeout(fadeOut);
      clearTimeout(triggerHero);
    };
  }, []);

  const bubble1 = "Oh, hello!".split("");
  const bubble2 = "You found me!".split("");

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeOut" } }}
          className="ca-grid pointer-events-none fixed inset-0 z-[80] grid place-items-center"
          aria-hidden="true"
        >
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.span
                key="b1"
                initial={{ opacity: 0, scale: 0.85, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -12, transition: { duration: 0.2 } }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
                className="col-start-1 row-start-1 rounded-2xl rounded-tl-none border-2 border-[var(--ca-ink)] bg-[var(--ca-yellow)] px-4 py-3 text-3xl font-medium leading-[1.1] text-[var(--ca-ink)] sm:text-[2.5rem]"
              >
                {bubble1.map((ch, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.045, duration: 0.2 }}
                    className="inline-block"
                  >
                    {ch === " " ? "\u00A0" : ch}
                  </motion.span>
                ))}
              </motion.span>
            ) : (
              <motion.span
                key="b2"
                initial={{ opacity: 0, scale: 0.85, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10, transition: { duration: 0.2 } }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
                className="col-start-1 row-start-1 rounded-2xl rounded-tl-none border-2 border-[var(--ca-ink)] bg-[var(--ca-yellow)] px-4 py-3 text-3xl font-medium leading-[1.1] text-[var(--ca-ink)] sm:text-[2.5rem]"
              >
                {bubble2.map((ch, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.045, duration: 0.2 }}
                    className="inline-block"
                  >
                    {ch === " " ? "\u00A0" : ch}
                  </motion.span>
                ))}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
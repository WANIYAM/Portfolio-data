"use client";

import { useRef, useState, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function InvertCursorArea({
  children,
  className = "",
  sizeClass = "h-64 w-64",
}: {
  children: ReactNode;
  className?: string;
  sizeClass?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 360, damping: 28, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 360, damping: 28, mass: 0.45 });

  function updateCoords(e: MouseEvent<HTMLDivElement>, snap = false) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const nextX = e.clientX - rect.left;
    const nextY = e.clientY - rect.top;
    if (snap) {
      x.jump(nextX);
      y.jump(nextY);
    }
    rawX.set(nextX);
    rawY.set(nextY);
  }

  return (
    <div
      ref={containerRef}
      onMouseEnter={(e) => {
        updateCoords(e, true);
        setHovered(true);
      }}
      onMouseMove={(e) => updateCoords(e)}
      onMouseLeave={() => setHovered(false)}
      className={`relative ${className}`}
    >
      {children}

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-30 hidden lg:block"
        style={{ x, y }}
      >
        <motion.div
          initial={false}
          animate={{
            scale: hovered ? 1 : 0.35,
            opacity: hovered ? 1 : 0,
          }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          className={`-translate-x-1/2 -translate-y-1/2 ${sizeClass} [backdrop-filter:invert(1)]`}
        >
          <span className="absolute -left-2 -top-2 h-4 w-4 bg-[var(--ca-ink)]" />
          <span className="absolute -right-2 -top-2 h-4 w-4 bg-[var(--ca-ink)]" />
          <span className="absolute -bottom-2 -left-2 h-4 w-4 bg-[var(--ca-ink)]" />
          <span className="absolute -bottom-2 -right-2 h-4 w-4 bg-[var(--ca-ink)]" />
        </motion.div>
      </motion.div>
    </div>
  );
}

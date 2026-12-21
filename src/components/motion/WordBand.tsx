"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * A band of big serif words that slides sideways as you scroll past it, the two rows in
 * opposite directions. Decorative (hidden from screen readers). Static under reduced motion.
 */
export default function WordBand({ words }: { words: readonly string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const left = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const right = useTransform(scrollYProgress, [0, 1], ["-22%", "0%"]);
  const row = [...words, ...words, ...words];

  return (
    <div ref={ref} className="band" aria-hidden="true">
      <motion.p className="band-row" style={reduce ? undefined : { x: left }}>
        {row.map((w, i) => (
          <span key={i}>
            <span className={i % 2 ? "em-serif" : undefined}>{w}</span>
            <span className="band-dot" />
          </span>
        ))}
      </motion.p>
      <motion.p className="band-row band-row-outline" style={reduce ? undefined : { x: right }}>
        {row.map((w, i) => (
          <span key={i}>
            <span>{w}</span>
            <span className="band-dot" />
          </span>
        ))}
      </motion.p>
    </div>
  );
}

"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useDriftOk, useScrollFx } from "@/lib/useMotionOk";

/**
 * A band of big serif words that slides sideways as you scroll past it, the two rows in
 * opposite directions. On phones it drifts by itself in CSS instead. Decorative (hidden from
 * screen readers). Static under reduced motion.
 */
export default function WordBand({ words }: { words: readonly string[] }) {
  const fx = useScrollFx();
  const drift = useDriftOk();
  if (fx && !drift) return <Moving words={words} />;
  return (
    <div className="band" aria-hidden="true">
      <p className="band-row band-drift"><Row words={words} serif loop /></p>
      <p className="band-row band-row-outline band-drift" data-back=""><Row words={words} /></p>
    </div>
  );
}

/** The words three times over, so the row can loop. `loop` styles each copy the same, so the seam never shows. */
function Row({ words, serif, loop }: { words: readonly string[]; serif?: boolean; loop?: boolean }) {
  return [...words, ...words, ...words].map((w, i) => (
    <span key={i}>
      <span className={serif && (loop ? i % words.length : i) % 2 ? "em-serif" : undefined}>{w}</span>
      <span className="band-dot" />
    </span>
  ));
}

function Moving({ words }: { words: readonly string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const left = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const right = useTransform(scrollYProgress, [0, 1], ["-22%", "0%"]);

  return (
    <div ref={ref} className="band" aria-hidden="true">
      <motion.p className="band-row" style={{ x: left }}><Row words={words} serif /></motion.p>
      <motion.p className="band-row band-row-outline" style={{ x: right }}><Row words={words} /></motion.p>
    </div>
  );
}

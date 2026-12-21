"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { traits } from "@/data/home";

/**
 * "How I work": the heading stays pinned on the left on wide screens while the four habits scroll
 * past on the right, each one lighting up as it reaches the middle of the screen. Plain list under reduced motion.
 */
export default function Traits() {
  return (
    <div className="traits">
      <div className="traits-head">
        <p className="status-line">How I work</p>
        <h2 id="traits-title" className="section-title">
          The habits behind the <span className="em-serif">numbers</span>
        </h2>
      </div>
      <ol className="traits-list">
        {traits.map((t, i) => (
          <Trait key={t.title} index={i} title={t.title} body={t.body} />
        ))}
      </ol>
    </div>
  );
}

function Trait({ index, title, body }: { index: number; title: string; body: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "start 45%"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.28, 1]);
  const x = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const line = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.li ref={ref} className="trait" style={reduce ? undefined : { opacity, x }}>
      <motion.span className="trait-line" aria-hidden="true" style={reduce ? undefined : { scaleX: line }} />
      <span className="trait-num">0{index + 1}</span>
      <h3 className="trait-title">{title}</h3>
      <p className="trait-body">{body}</p>
    </motion.li>
  );
}

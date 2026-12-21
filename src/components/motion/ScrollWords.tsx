"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

type Word = { t: string; em?: boolean };

/**
 * A heading whose words light up one after another as it scrolls up the screen.
 * The full text is always in the DOM (screen readers read it once); reduced motion shows it plainly.
 */
export default function ScrollWords({
  id,
  words,
  className,
}: {
  id?: string;
  words: Word[];
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "start 35%"] });

  return (
    <h2 ref={ref} id={id} className={className}>
      {words.map((w, i) => {
        const inner = w.em ? <span className="em-serif">{w.t}</span> : w.t;
        return (
          <span key={i}>
            {reduce ? (
              inner
            ) : (
              <Lit progress={scrollYProgress} from={i / words.length} to={(i + 1) / words.length}>
                {inner}
              </Lit>
            )}
            {i < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </h2>
  );
}

function Lit({
  progress,
  from,
  to,
  children,
}: {
  progress: MotionValue<number>;
  from: number;
  to: number;
  children: React.ReactNode;
}) {
  const opacity = useTransform(progress, [from, to], [0.15, 1]);
  const y = useTransform(progress, [from, to], ["0.25em", "0em"]);
  return (
    <motion.span className="inline-block" style={{ opacity, y }}>
      {children}
    </motion.span>
  );
}

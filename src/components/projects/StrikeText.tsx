"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/** Text that gets crossed out as it scrolls up the screen. Already crossed out under reduced motion. */
export default function StrikeText({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 45%"] });
  const size = useTransform(scrollYProgress, [0, 1], ["0% 1.5px", "100% 1.5px"]);
  return (
    <motion.span ref={ref} className="strike-text" style={{ backgroundSize: reduce ? "100% 1.5px" : size }}>
      {children}
    </motion.span>
  );
}

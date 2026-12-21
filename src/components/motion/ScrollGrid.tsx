"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

/**
 * The page's backdrop: faint spreadsheet grid lines that start skewed and drifting, and settle into
 * a straight, even grid as you scroll down the page (the site's idea, sheets to system, in the background).
 * Fixed, behind everything, pointer-events none, transform-only. Still and straight under reduced motion.
 */
export default function ScrollGrid() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.5 });
  const skew = useTransform(p, [0, 0.35], [-7, 0]);
  const rotate = useTransform(p, [0, 0.35], [-3, 0]);
  const y = useTransform(p, [0, 1], ["0%", "-12%"]);
  const opacity = useTransform(p, [0, 0.12, 0.35], [0.55, 0.8, 1]);

  return (
    <div className="scroll-grid" aria-hidden="true">
      <motion.div className="scroll-grid-lines" style={reduce ? undefined : { skewX: skew, rotate, y, opacity }} />
    </div>
  );
}

"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useScrollFx } from "@/lib/useMotionOk";

/**
 * The page's backdrop: faint spreadsheet grid lines that start skewed and drifting, and settle into
 * a straight, even grid as you scroll down the page (the site's idea, sheets to system, in the background).
 * Fixed, behind everything, pointer-events none, transform-only. Still and straight on phones and under reduced motion.
 */
export default function ScrollGrid() {
  const fx = useScrollFx();
  return (
    <div className="scroll-grid" aria-hidden="true">
      {fx ? <Moving /> : <div className="scroll-grid-lines" />}
    </div>
  );
}

function Moving() {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.5 });
  const skew = useTransform(p, [0, 0.35], [-7, 0]);
  const rotate = useTransform(p, [0, 0.35], [-3, 0]);
  const y = useTransform(p, [0, 1], ["0%", "-12%"]);
  const opacity = useTransform(p, [0, 0.12, 0.35], [0.55, 0.8, 1]);

  return <motion.div className="scroll-grid-lines" style={{ skewX: skew, rotate, y, opacity }} />;
}

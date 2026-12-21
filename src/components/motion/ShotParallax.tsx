"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Moves a screenshot a little inside its frame as the card crosses the screen, so the image
 * seems to sit behind the card. The image is scaled up 8% to keep the frame covered. Static under reduced motion.
 */
export default function ShotParallax({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <div ref={ref} className={className}>
      <motion.div className="shot-inner" style={reduce ? undefined : { y, scale: 1.08 }}>
        {children}
      </motion.div>
    </div>
  );
}

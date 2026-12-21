"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

/**
 * A section title that slides into place as it scrolls up the screen, tied to scroll position
 * (no timers, so it never holds the page). Static under reduced motion.
 */
export default function ScrollTitle({
  children,
  id,
  className = "section-title",
  as = "h2",
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
  as?: "h2" | "h3";
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 55%"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const x = useTransform(p, [0, 1], ["6%", "0%"]);
  const opacity = useTransform(p, [0, 0.6], [0.15, 1]);
  const Tag = as === "h2" ? motion.h2 : motion.h3;

  return (
    <Tag ref={ref} id={id} className={className} style={reduce ? undefined : { x, opacity }}>
      {children}
    </Tag>
  );
}

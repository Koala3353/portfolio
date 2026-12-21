"use client";

import { motion, useReducedMotion } from "motion/react";

/** Fades content up 8px once as it enters the viewport. Static under reduced motion. */
export default function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
  tone,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
  /** Sets data-tone, for the sage, slate and clay accents. */
  tone?: string;
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      data-tone={tone}
      initial={reduce ? false : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

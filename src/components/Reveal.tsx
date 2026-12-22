"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useScrollFx } from "@/lib/useMotionOk";

/** Brings content in once as it enters the viewport, its direct children one after another from the top. Static under reduced motion. */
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
  const fx = useScrollFx();
  const [seen, setSeen] = useState(false);
  if (!fx) {
    const Plain = as;
    return (
      <Plain className={className} data-tone={tone}>
        {children}
      </Plain>
    );
  }
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      data-tone={tone}
      data-cascade={seen ? "" : undefined}
      style={{ "--cascade-delay": `${delay}s` } as React.CSSProperties}
      onViewportEnter={() => setSeen(true)}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

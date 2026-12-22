"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useScrollFx } from "@/lib/useMotionOk";

/**
 * A section title that settles into place as it scrolls up the screen, tied to scroll position
 * (no timers, so it never holds the page). It rises by default, so its left edge always lines up
 * with the text below; `slide` brings it in from the side instead (the home page). Static on phones and under reduced motion.
 */
type Props = {
  children: React.ReactNode;
  id?: string;
  className?: string;
  as?: "h2" | "h3";
  slide?: boolean;
};

export default function ScrollTitle(props: Props) {
  if (useScrollFx()) return <Moving {...props} />;
  const Tag = props.as ?? "h2";
  return (
    <Tag id={props.id} className={props.className ?? "section-title"}>
      {props.children}
    </Tag>
  );
}

function Moving({ children, id, className = "section-title", as = "h2", slide = false }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 55%"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const x = useTransform(p, [0, 1], ["6%", "0%"]);
  const y = useTransform(p, [0, 1], [28, 0]);
  const opacity = useTransform(p, [0, 0.6], [0.15, 1]);
  const Tag = as === "h2" ? motion.h2 : motion.h3;

  return (
    <Tag ref={ref} id={id} className={className} style={slide ? { x, opacity } : { y, opacity }}>
      {children}
    </Tag>
  );
}

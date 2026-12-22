"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useScrollFx } from "@/lib/useMotionOk";

/**
 * Tips a block up into place as it scrolls in: it starts slightly smaller and tilted back, and
 * straightens out by the time it reaches the middle of the screen. Tied to scroll, so scrolling
 * back reverses it. Static on phones and under reduced motion.
 */
type Props = { children: React.ReactNode; className?: string };

export default function ScrollIn(props: Props) {
  if (useScrollFx()) return <Moving {...props} />;
  return (
    <div className={props.className}>
      <div className="h-full">{props.children}</div>
    </div>
  );
}

function Moving({ children, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 45%"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });
  const scale = useTransform(p, [0, 1], [0.9, 1]);
  const rotateX = useTransform(p, [0, 1], [14, 0]);
  const y = useTransform(p, [0, 1], [60, 0]);
  const opacity = useTransform(p, [0, 0.5], [0.3, 1]);

  return (
    <div ref={ref} className={className} style={{ perspective: 1400 }}>
      <motion.div style={{ scale, rotateX, y, opacity, transformOrigin: "50% 0%" }} className="h-full">
        {children}
      </motion.div>
    </div>
  );
}

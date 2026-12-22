"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useScrollFx } from "@/lib/useMotionOk";

/**
 * Moves a screenshot a little inside its frame as the card crosses the screen, so the image
 * seems to sit behind the card. The image is scaled up 8% to keep the frame covered. Static on phones and under reduced motion.
 */
type Props = { children: React.ReactNode; className?: string };

export default function ShotParallax(props: Props) {
  if (useScrollFx()) return <Moving {...props} />;
  return (
    <div className={props.className}>
      <div className="shot-inner">{props.children}</div>
    </div>
  );
}

function Moving({ children, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <div ref={ref} className={className}>
      <motion.div className="shot-inner" style={{ y, scale: 1.08 }}>
        {children}
      </motion.div>
    </div>
  );
}

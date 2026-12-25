"use client";

import { motion } from "motion/react";
import RichText from "@/components/RichText";
import { moves } from "@/data/initiative";
import { useScrollFx } from "@/lib/useMotionOk";

const ease = [0.22, 1, 0.36, 1] as const;
const row = { hide: {}, show: { transition: { staggerChildren: 0.14 } } };
const fade = { hide: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } };
const strike = { hide: { scaleX: 0 }, show: { scaleX: 1, transition: { delay: 0.35, duration: 0.5, ease } } };
const wipe = {
  hide: { opacity: 0, clipPath: "inset(-10% 100% -20% -2%)" },
  show: { opacity: 1, clipPath: "inset(-10% -2% -20% -2%)", transition: { delay: 0.5, duration: 0.8, ease } },
};

/** One row per place: the old way is crossed out, the new way wipes in, then the result. Plays once per row. */
export default function Initiative() {
  const fx = useScrollFx();
  return (
    <ol className="moves">
      {moves.map((m) => (
        <motion.li
          key={m.where}
          className="move"
          variants={row}
          initial="hide"
          animate={fx ? undefined : "show"}
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
        >
          <motion.div variants={fade} className="move-where">
            <p className="font-medium">{m.where}</p>
            <p className="mt-1 text-sm text-subtle">{m.role}</p>
          </motion.div>
          <motion.div variants={row} className="min-w-0">
            <motion.p variants={fade} className="move-before">
              <span className="sr-only">Before: </span>
              <span className="relative">
                {m.before}
                <motion.span variants={strike} className="move-strike" aria-hidden="true" />
              </span>
            </motion.p>
            <motion.p variants={wipe} className="move-after">
              <span className="sr-only">After: </span>
              {m.after}
            </motion.p>
            <motion.p variants={fade} className="move-note">
              <RichText text={m.move} />
            </motion.p>
          </motion.div>
          <motion.p variants={fade} className="move-result">
            <span className="mark">{m.result}</span>
            <span className="move-label">{m.resultLabel}</span>
          </motion.p>
        </motion.li>
      ))}
    </ol>
  );
}

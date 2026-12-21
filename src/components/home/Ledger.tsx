"use client";

import { motion, useReducedMotion } from "motion/react";
import { ledger } from "@/data/home";
import RichText from "@/components/RichText";

/**
 * "What I changed": each row strikes out the old figure and pops the highlighted new one in
 * as it scrolls into view (once). Under reduced motion the end state shows straight away.
 */
export default function Ledger() {
  const reduce = useReducedMotion();
  return (
    <ul className="ledger">
      {ledger.map((row, i) => (
        <motion.li
          key={row.what}
          className="ledger-row"
          initial={reduce ? false : "off"}
          whileInView="on"
          viewport={{ once: true, amount: 0.6 }}
          variants={{ off: { opacity: 0, y: 8 }, on: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.04 }}
        >
          <span className="ledger-what">
            {row.what}
            <span className="ledger-where">{row.where}</span>
            <span className="ledger-note"><RichText text={row.note} /></span>
          </span>
          <span className="ledger-change">
            {row.side && <span className="ledger-side">{row.side}</span>}
            {row.before && (
              <span className="ledger-before">
                <span className="sr-only">from </span>
                {row.before}
                <motion.span
                  className="ledger-strike"
                  aria-hidden="true"
                  variants={{ off: { scaleX: 0 }, on: { scaleX: 1 } }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
                />
              </span>
            )}
            {row.before && (
              <span className="ledger-arrow" aria-hidden="true">
                →
              </span>
            )}
            <motion.span
              className="ledger-after"
              variants={{ off: { opacity: 0, scale: 0.85 }, on: { opacity: 1, scale: 1 } }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
            >
              {row.before && <span className="sr-only">to </span>}
              {row.after}
            </motion.span>
          </span>
        </motion.li>
      ))}
    </ul>
  );
}

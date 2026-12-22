"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { ledger } from "@/data/home";
import RichText from "@/components/RichText";
import { useDriftOk, usePinOk } from "@/lib/useMotionOk";
import Ledger from "./Ledger";

/**
 * "What I changed" as a pinned scroll story, one result per slide: the panel stays put while you scroll
 * through it. Each slide reveals from top to bottom on its own clock: company, title, the old figure being
 * struck out, the new one, then the note. The last slide fades out first, so nothing swaps in one frame.
 * Scrolling is never held: the section is simply tall, and the sticky panel reads its position.
 * Phones get a shorter note per slide, so it always fits. Phones held sideways and reduced motion get the plain list.
 */
export default function ChangeStory() {
  const pin = usePinOk();
  return pin ? <Story /> : <Ledger />;
}

const n = ledger.length;
const ease = [0.22, 1, 0.36, 1] as const;

const slide = {
  hide: {},
  show: { transition: { delayChildren: 0.05, staggerChildren: 0.13 } },
  gone: { opacity: 0, y: -14, transition: { duration: 0.2, ease: "easeIn" as const } },
};
/** One line of a slide, uncovered from its top edge down while it rises. The negative insets leave room for descenders. */
const line = {
  hide: { opacity: 0, y: 22, clipPath: "inset(0% -5% 100% -5%)" },
  show: { opacity: 1, y: 0, clipPath: "inset(-15% -5% -25% -5%)", transition: { duration: 0.75, ease } },
};
const oldFigure = {
  hide: { opacity: 0, y: 22, scale: 1 },
  show: {
    opacity: [0, 1, 1, 0.55],
    y: [22, 0, 0, 0],
    scale: [1, 1, 1, 0.8],
    transition: { duration: 1.3, times: [0, 0.35, 0.65, 1], ease },
  },
};
const strike = { hide: { scaleX: 0 }, show: { scaleX: 1, transition: { delay: 0.4, duration: 0.4, ease } } };

function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const eased = useSpring(scrollYProgress, { stiffness: 160, damping: 32, mass: 0.35 });
  // Phones follow the finger directly; easing on top of the phone's own scrolling reads as lag.
  const p = useDriftOk() ? scrollYProgress : eased;
  const [i, setI] = useState(0);
  useMotionValueEvent(p, "change", (v) => setI(Math.min(n - 1, Math.max(0, Math.floor(v * n * 0.9999)))));

  const stage = useRef<HTMLDivElement>(null);
  const seen = useInView(stage, { once: true, amount: 0.35 });
  const bar = useTransform(p, [0, 1], ["0%", "100%"]);
  const row = ledger[i];

  return (
    <div ref={ref} className="story" style={{ "--n": n } as React.CSSProperties}>
      <div className="story-pin">
        <ol className="story-list" aria-label="Changes">
          {ledger.map((r, k) => (
            <li key={r.what} data-on={k === i ? "" : undefined} data-done={k < i ? "" : undefined}>
              <span className="font-mono text-xs text-subtle">0{k + 1}</span>
              <span>
                <span className="story-what">{r.what}</span>
                <span className="story-where">{r.where}</span>
              </span>
            </li>
          ))}
        </ol>

        <div ref={stage} className="story-stage" aria-live="polite">
          <p className="story-count" aria-hidden="true">
            <span className="text-fg">0{i + 1}</span> / 0{n}
          </p>
          <AnimatePresence mode="wait">
            <motion.div key={i} className="story-slide" variants={slide} initial="hide" animate={seen ? "show" : "hide"} exit="gone">
              <div className="story-head">
                <motion.p variants={line} className="status-line">{row.where}</motion.p>
                <motion.p variants={line} className="story-title">{row.what}</motion.p>
              </div>
              <div className="story-body">
                <div className="story-figures">
                  {row.side && <motion.p variants={line} className="story-side">{row.side}</motion.p>}
                  {row.before && (
                    <motion.p variants={oldFigure} className="story-before">
                      <span className="sr-only">from </span>
                      {row.before}
                      <motion.span variants={strike} className="story-strike" aria-hidden="true" />
                    </motion.p>
                  )}
                  <motion.p variants={line} className="story-after">
                    {row.before && <span className="sr-only">to </span>}
                    <span className="mark">{row.after}</span>
                  </motion.p>
                </div>
                <motion.p variants={line} className="story-note">
                  <span className="story-note-full"><RichText text={row.note} /></span>
                  <span className="story-note-short"><RichText text={row.short} /></span>
                </motion.p>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="story-bar" aria-hidden="true">
            <motion.span style={{ width: bar }} />
          </div>
        </div>
      </div>
    </div>
  );
}

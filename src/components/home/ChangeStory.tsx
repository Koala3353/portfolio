"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { ledger } from "@/data/home";
import RichText from "@/components/RichText";
import { usePinOk } from "@/lib/useMotionOk";
import Ledger from "./Ledger";

/**
 * "What I changed" as a pinned scroll story, one result per slide: the panel stays put while you scroll
 * through it, and for each change the old figure is struck out and the new one rises in its place.
 * Scrolling is never held: the section is simply tall, and the sticky panel reads its position.
 * Phones get a shorter note per slide, so it always fits. Phones held sideways and reduced motion get the plain list.
 */
export default function ChangeStory() {
  const pin = usePinOk();
  return pin ? <Story /> : <Ledger />;
}

const n = ledger.length;

function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 160, damping: 32, mass: 0.35 });
  const [i, setI] = useState(0);
  useMotionValueEvent(p, "change", (v) => setI(Math.min(n - 1, Math.max(0, Math.floor(v * n * 0.9999)))));

  // Progress inside the current change, 0 to 1.
  const local = useTransform(p, (v) => Math.min(1, Math.max(0, v * n - Math.min(n - 1, Math.floor(v * n * 0.9999)))));
  const strike = useTransform(local, [0, 0.2], [0, 1]);
  const beforeOpacity = useTransform(local, [0.12, 0.32], [1, 0.4]);
  const beforeScale = useTransform(local, [0.12, 0.35], [1, 0.75]);
  const afterY = useTransform(local, [0, 0.25], ["10%", "0%"]);
  const afterOpacity = useTransform(local, [0, 0.12], [0.4, 1]);
  const bar = useTransform(p, [0, 1], ["0%", "100%"]);
  const row = ledger[i];

  return (
    <div ref={ref} className="story" style={{ "--n": n } as React.CSSProperties}>
      {/* Phones: where each swipe comes to rest, one per result. */}
      {ledger.map((r, k) => (
        <span key={r.what} className="story-snap" style={{ "--k": k } as React.CSSProperties} aria-hidden="true" />
      ))}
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

        <div className="story-stage" aria-live="polite">
          <div className="story-head">
            <div className="min-w-0">
              <p className="status-line">{row.where}</p>
              <p className="story-title">{row.what}</p>
            </div>
            <p className="story-count" aria-hidden="true">
              <span className="text-fg">0{i + 1}</span> / 0{n}
            </p>
          </div>
          <div className="story-body">
          <div className="story-figures">
            {row.side && (
              <p key={`s-${i}`} className="story-side">
                {row.side}
              </p>
            )}
            {row.before && (
              <motion.p key={`b-${i}`} className="story-before" style={{ opacity: beforeOpacity, scale: beforeScale }}>
                <span className="sr-only">from </span>
                {row.before}
                <motion.span className="story-strike" style={{ scaleX: strike }} aria-hidden="true" />
              </motion.p>
            )}
            <motion.p key={`a-${i}`} className="story-after" style={i === 0 ? undefined : { opacity: afterOpacity, y: afterY }}>
              {row.before && <span className="sr-only">to </span>}
              <span className="mark">{row.after}</span>
            </motion.p>
          </div>
          <motion.p
            key={`n-${i}`}
            className="story-note"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="story-note-full"><RichText text={row.note} /></span>
            <span className="story-note-short"><RichText text={row.short} /></span>
          </motion.p>
          </div>
          <div className="story-bar" aria-hidden="true">
            <motion.span style={{ width: bar }} />
          </div>
        </div>
      </div>
    </div>
  );
}

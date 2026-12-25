"use client";

import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import type { Project } from "@/data/projects";
import ProjectPeek from "@/components/projects/ProjectPeek";

export type Lane = {
  id: string;
  title: string;
  kicker: string;
  body: string;
  proof: string[];
  contests: { place: string; name: string; note: string }[];
  work: Project[];
};

const tones = ["sage", "slate", "clay"] as const;
const ease = [0.22, 1, 0.36, 1] as const;

/**
 * The three lanes as one file with index tabs. The tabs follow the ARIA tabs pattern
 * (arrow keys, Home and End), the active tab joins the panel below it, and switching
 * slides the old lane out and the new one in, with its projects arriving one after another.
 * Each project opens a preview window first. Reduced motion: lanes swap with no movement.
 */
export default function LaneTabs({ lanes }: { lanes: Lane[] }) {
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();
  const lane = lanes[active];
  const tone = tones[active % tones.length];

  const select = (i: number) => {
    setDir(i > active ? 1 : -1);
    setActive(i);
  };

  function onKeyDown(e: React.KeyboardEvent, i: number) {
    const last = lanes.length - 1;
    const next =
      e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : -1;
    if (next < 0) return;
    e.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="lanes mt-12" data-tone={tone}>
      <div role="tablist" aria-label="Lanes" className="lane-tabs">
        {lanes.map((l, i) => {
          const on = i === active;
          return (
            <button
              key={l.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${i}`}
              aria-selected={on}
              aria-controls={`${base}-panel`}
              tabIndex={on ? 0 : -1}
              data-tone={tones[i % tones.length]}
              className="lane-tab"
              onClick={() => select(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {on && (
                <motion.span
                  layoutId={reduce ? undefined : `${base}-tab-bg`}
                  className="lane-tab-bg"
                  transition={{ duration: 0.5, ease }}
                />
              )}
              <span className="lane-tab-num">0{i + 1}</span>
              <span className="lane-tab-title">{l.title}</span>
              <span className="lane-tab-count">{l.work.length}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${base}-panel`}
        aria-labelledby={`${base}-tab-${active}`}
        className="lane-panel"
      >
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <motion.div
            key={lane.id}
            custom={dir}
            className="lane-body"
            variants={{
              enter: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: d * 40, filter: "blur(6px)" }),
              center: { opacity: 1, x: 0, filter: "blur(0px)" },
              exit: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: d * -40, filter: "blur(6px)" }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: reduce ? 0 : 0.45, ease }}
          >
            <div className="lane-intro">
              <p className="status-line">{lane.kicker}</p>
              <h3 className="lane-title">{lane.title}</h3>
              <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-muted">{lane.body}</p>
              <ul className="mt-6 grid gap-3">
                {lane.proof.map((line) => (
                  <li key={line} className="tick">
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0">
              <p className="status-line">{lane.work.length} projects</p>
              <ul className="lane-work">
                {lane.work.map((w, k) => (
                  <motion.li
                    key={w.slug}
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: reduce ? 0 : 0.12 + k * 0.035, duration: 0.4, ease }}
                  >
                    <ProjectPeek project={w} className="lane-item group">
                      <span className="lane-item-year">{w.year}</span>
                      <span className="min-w-0 flex-1 text-left">
                        <span className="lane-item-title">{w.title}</span>
                        <span className="lane-item-cat">{w.category}</span>
                      </span>
                      <ArrowUpRight aria-hidden className="lane-item-arrow" />
                    </ProjectPeek>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="col-span-full min-w-0">
              <p className="status-line">Competitions, 2025 to 2026</p>
              <ul className="lane-contests">
                {lane.contests.map((c) => (
                  <li key={c.name}>
                    <span className="lane-place">{c.place}</span>
                    <span className="min-w-0">
                      <span className="lane-item-title">{c.name}</span>
                      <span className="mt-0.5 block text-sm leading-snug text-muted">{c.note}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

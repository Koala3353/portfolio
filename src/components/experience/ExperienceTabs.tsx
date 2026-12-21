"use client";

import { useId, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { categoryLabels, type ExperienceCategory, type ExperienceEntry as Entry } from "@/data/experience";
import ExperienceEntry from "./ExperienceEntry";

type Filter = "all" | ExperienceCategory;
const filters: Filter[] = ["all", "work", "leadership"];
const label = (f: Filter) => (f === "all" ? "All" : categoryLabels[f]);

export default function ExperienceTabs({ entries }: { entries: Entry[] }) {
  const [active, setActive] = useState<Filter>("all");
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const shown = active === "all" ? entries : entries.filter((e) => e.category === active);
  const years = [...new Set(shown.map((e) => e.start.slice(0, 4)))];
  const reduce = useReducedMotion();
  const railRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: railRef, offset: ["start 60%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  function onKeyDown(e: React.KeyboardEvent, i: number) {
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % filters.length;
    if (e.key === "ArrowLeft") next = (i - 1 + filters.length) % filters.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = filters.length - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(filters[next]);
    refs.current[next]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label="Filter experience" className="flex flex-wrap gap-2">
        {filters.map((f, i) => {
          const selected = f === active;
          const count = f === "all" ? entries.length : entries.filter((e) => e.category === f).length;
          return (
            <button
              key={f}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${f}`}
              aria-selected={selected}
              aria-controls={`${id}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(f)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors ${
                selected ? "border-fg bg-fg text-bg" : "border-line text-muted hover:border-subtle hover:text-fg"
              }`}
            >
              {label(f)} <span className="font-mono text-xs opacity-70 tabular">{count}</span>
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} className="tl mt-12" ref={railRef}>
        <div className="tl-rail" aria-hidden="true">
          <motion.div className="tl-rail-fill" style={{ scaleY: reduce ? 1 : fill }} />
        </div>
        {years.map((y) => (
          <section key={y} className="tl-year" aria-label={y}>
            <div className="tl-year-col">
              <p className="tl-year-label">{y}</p>
            </div>
            <div className="tl-entries">
              {shown
                .filter((e) => e.start.startsWith(y))
                .map((e) => (
                  <ExperienceEntry key={`${e.org}-${e.role}-${e.start}`} entry={e} />
                ))}
            </div>
          </section>
        ))}
        <p className="tl-end">That&apos;s where it started.</p>
      </div>
    </div>
  );
}

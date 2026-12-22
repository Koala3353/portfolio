"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { useScrollFx } from "@/lib/useMotionOk";
import { categoryLabels, roleStats, type ExperienceCategory, type ExperienceEntry as Entry } from "@/data/experience";
import { achievementStats, type Achievement } from "@/data/achievements";
import ExperienceEntry from "./ExperienceEntry";
import WinEntry from "./WinEntry";

type Filter = "all" | ExperienceCategory | "competitions";
const filters: Filter[] = ["work", "leadership", "competitions", "all"];
const label = (f: Filter) => (f === "all" ? "All" : f === "competitions" ? "Competitions" : categoryLabels[f]);

type Item =
  | { kind: "role"; date: string; cat: Filter; entry: Entry }
  | { kind: "win"; date: string; cat: Filter; a: Achievement };

/** "2026" sorts after every month of 2026, so year-only results sit at the end of their year. */
const sortKey = (d: string) => (d.length === 4 ? `${d}-00` : d.slice(0, 7));

export default function ExperienceTabs({ entries, wins }: { entries: Entry[]; wins: Achievement[] }) {
  const [active, setActive] = useState<Filter>("work");
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const items: Item[] = [
    ...entries.map((entry) => ({ kind: "role" as const, date: entry.start, cat: entry.category as Filter, entry })),
    ...wins.map((a) => ({ kind: "win" as const, date: a.dateTime, cat: "competitions" as Filter, a })),
  ].sort((x, y) => {
    const lead = (i: Item) => (i.kind === "role" && i.entry.lead ? 1 : 0);
    if (x.date.slice(0, 4) === y.date.slice(0, 4) && lead(x) !== lead(y)) return lead(y) - lead(x);
    return sortKey(y.date).localeCompare(sortKey(x.date));
  });
  // Opens on Work so recruiters see jobs first; /experience#competitions (or #leadership, #all) opens with that filter on
  useEffect(() => {
    const h = location.hash.slice(1) as Filter;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading the URL once on load
    if (filters.includes(h)) setActive(h);
  }, []);
  const countOf = (f: Filter) => (f === "all" ? items.length : items.filter((i) => i.cat === f).length);
  const shown = active === "all" ? items : items.filter((i) => i.cat === active);
  const stats = active === "competitions" ? achievementStats : active === "leadership" ? roleStats.leadership : roleStats.work;
  const years = [...new Set(shown.map((i) => i.date.slice(0, 4)))];
  const fx = useScrollFx();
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
      <div role="tablist" aria-label="Filter experience" className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {filters.map((f, i) => {
          const selected = f === active;
          const count = countOf(f);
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
              className={`inline-flex h-11 items-center justify-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors ${
                selected ? "border-fg bg-fg text-bg" : "border-line text-muted hover:border-subtle hover:text-fg"
              }`}
            >
              {label(f)} <span className={`font-mono text-xs tabular ${selected ? "text-bg/75" : "text-subtle"}`}>{count}</span>
            </button>
          );
        })}
      </div>
      <dl className="tl-stats">
        {stats.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd className="tabular">{s.value}</dd>
          </div>
        ))}
      </dl>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} className="tl mt-12" ref={railRef}>
        <div className="tl-rail" aria-hidden="true">
          <motion.div className="tl-rail-fill" style={{ scaleY: fx ? fill : 1 }} />
        </div>
        {years.map((y) => (
          <section key={y} className="tl-year" aria-label={y}>
            <div className="tl-year-col">
              <p className="tl-year-label">{y}</p>
            </div>
            <div className="tl-entries">
              {shown
                .filter((i) => i.date.startsWith(y))
                .map((i) =>
                  i.kind === "role" ? (
                    <ExperienceEntry key={`${i.entry.org}-${i.entry.role}-${i.entry.start}`} entry={i.entry} />
                  ) : (
                    <WinEntry key={i.a.title} a={i.a} />
                  )
                )}
            </div>
          </section>
        ))}
        <p className="tl-end">That&apos;s where it started.</p>
      </div>
    </div>
  );
}

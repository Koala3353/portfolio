"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { month, monthName, pagesSites, peak, TOTAL, tracks, years, type Item } from "@/data/initiative";

/** Bars at least this many months long carry their own name; the rest have it to their left. */
const NAMED_INSIDE = 9;

const span = (b: Item) => {
  const from = month(b.start);
  return { from, to: b.end === undefined ? from + 1 : b.end ? month(b.end) + 1 : TOTAL };
};
const all = tracks.flatMap((t) => t.items.map(span));
const runningIn = (m: number) => all.filter((s) => s.from <= m && m < s.to).length;
const sitesBy = (m: number) => pagesSites.started.reduce((n, s) => n + (month(s.at) <= m ? s.n : 0), 0);

/**
 * The timeline as a full screen that stays put while you scroll: a line travels from 2021 to today, drawing
 * each bar as it passes, and the chart slides along under it. That leaves every month wide enough to read on
 * a phone. Scrolling is never held: the section is simply tall, and the sticky panel reads its position.
 */
export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const el = view.current;
    if (!el) return;
    const read = () => setWidth(el.clientWidth);
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // One month in pixels: the chart is always wider than its window, so it has somewhere to travel.
  // On phones the last year and a half fits the screen, so the current bars keep their names in view.
  const unit = Math.max(Math.min(22, (width || 390) / 18.5), (width * 1.5) / TOTAL);
  const full = unit * TOTAL;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // The first three years were quieter, so they pass faster; the end holds for a moment.
  const at = useTransform(scrollYProgress, [0, 0.26, 0.95], [3, 36, TOTAL]);
  const head = useTransform(at, (m) => m * unit);
  const slide = useTransform(head, (x) => -Math.min(Math.max(0, full - width), Math.max(0, x - width * 0.68)));
  const line = useTransform(() => head.get() + slide.get());
  const clip = useTransform(head, (x) => `inset(0 ${Math.max(0, full - x)}px 0 0)`);

  const [now, setNow] = useState(3);
  useMotionValueEvent(at, "change", (m) => setNow(Math.min(TOTAL - 1, Math.floor(m))));
  const running = runningIn(now);

  return (
    <div ref={ref} className="trip">
      <div className="trip-pin">
        <div className="trip-now" aria-hidden="true">
          <p className="trip-month" data-peak={now === month(peak.at) ? "" : undefined}>{monthName(now)}</p>
          <p className="trip-count">
            <span className="font-mono text-fg">{running}</span> {running === 1 ? "thing" : "things"} going on
          </p>
        </div>

        <div className="trip-chart">
          <div className="trip-axis" aria-hidden="true">
            <div ref={view} className="trip-window">
              <motion.div className="trip-canvas" style={{ x: slide, width: full }}>
                {years.map((y, i) => (
                  <span key={y} style={{ left: i * 12 * unit }}>{y}</span>
                ))}
              </motion.div>
            </div>
          </div>

          {tracks.map((t) => {
            const rows = Math.max(...t.items.map((b) => b.row));
            return (
              <div key={t.label} className="trip-lane" style={{ "--rows": rows } as React.CSSProperties}>
                <h3 className="trip-label">{t.label}</h3>
                <div className="trip-window">
                  <motion.div className="trip-canvas trip-grid" style={{ x: slide, width: full, "--year": `${unit * 12}px` } as never}>
                    <Bars items={t.items} rows={rows} unit={unit} ghost />
                    <motion.div className="trip-drawn" style={{ clipPath: clip }}>
                      <Bars items={t.items} rows={rows} unit={unit} />
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            );
          })}

          <div className="trip-lane trip-lane-sites">
            <h3 className="trip-label">
              Websites on GitHub Pages <span className="trip-sites">{sitesBy(now)}</span>
            </h3>
            <div className="trip-window" aria-hidden="true">
              <motion.div className="trip-canvas trip-grid" style={{ x: slide, width: full, "--year": `${unit * 12}px` } as never}>
                <motion.div className="trip-drawn" style={{ clipPath: clip }}>
                  {pagesSites.started.map((m) => (
                    <span key={m.at} className="once-stack" style={{ left: month(m.at) * unit, width: unit }}>
                      {Array.from({ length: m.n }, (_, i) => (
                        <span key={i} />
                      ))}
                    </span>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </div>

          <Head x={line} />
        </div>
      </div>
    </div>
  );
}

/** The travelling line. */
function Head({ x }: { x: MotionValue<number> }) {
  return (
    <div className="trip-head-track" aria-hidden="true">
      <motion.span className="trip-head" style={{ x }} />
    </div>
  );
}

/** One group's bars. The ghost copy shows faintly what is still to come, without names. */
function Bars({ items, rows, unit, ghost = false }: { items: Item[]; rows: number; unit: number; ghost?: boolean }) {
  return (
    <ul className="trip-bars" data-ghost={ghost ? "" : undefined} aria-hidden={ghost || undefined}>
      {items.map((b) => {
        const { from, to } = span(b);
        const event = b.end === undefined;
        const inside = !event && to - from >= NAMED_INSIDE;
        return (
          <li key={b.name} style={{ top: `${((b.row - 1) / rows) * 100}%`, height: `${100 / rows}%`, left: from * unit, width: (to - from) * unit }}>
            {event ? <span className="trip-dot" /> : <span className="trip-bar" data-now={b.end === null ? "" : undefined} />}
            {!ghost && (
              <>
                <span className="trip-name" data-in={inside ? "" : undefined}>{b.name}</span>
                <span className="sr-only">
                  , {monthName(from)}
                  {event ? "" : ` to ${b.end ? monthName(to - 1) : "now"}`}
                </span>
              </>
            )}
          </li>
        );
      })}
    </ul>
  );
}

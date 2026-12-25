"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { glosses, month, monthName, repoStarts, peak, TOTAL, tracks, years, type Item } from "@/data/initiative";

/** Whether a bar of `months` is long enough to carry its own name; the rest have it to their left. */
const fits = (name: string, months: number) => months >= Math.max(7, name.length * 0.3);
/** The month the line starts on, a little way in so the first bars are already there. */
const START = 4;

const span = (b: Item) => {
  const from = month(b.start);
  return { from, to: b.end === undefined ? from + 1 : b.end ? month(b.end) + 1 : TOTAL };
};
// Awards are results, not something under way, so they stay out of the count.
const all = tracks.flatMap((t) => t.items.filter((b) => b.end !== undefined || t.label === "Competitions").map(span));
const runningIn = (m: number) => all.filter((s) => s.from <= m && m < s.to).length;
/** The projects from the latest month that has names to show, up to month `m`. */
const newestRepos = (m: number) => repoStarts.filter((s) => month(s.at) <= m && s.names.length).at(-1)?.names ?? [];
const reposBy = (m: number) => repoStarts.reduce((n, s) => n + (month(s.at) <= m ? s.n : 0), 0);

/**
 * How far the line has got, by scroll. It goes from one explanation to the next, giving each about the same
 * amount of scrolling, so quiet years pass quickly and a month where three things began takes its time.
 */
const stops: number[] = [];
for (const g of glosses) stops.push(Math.max(g.from + 0.5, START, (stops.at(-1) ?? 0) + 0.6));
const route = [...stops, TOTAL];
const weights = route.slice(1).map((t, i) => 1 + (t - route[i]) * 0.1);
const sum = weights.reduce((a, b) => a + b, 0);
const marks = route.map((_, i) => (weights.slice(0, i).reduce((a, b) => a + b, 0) / sum) * 0.97);

/**
 * The timeline as a full screen that stays put while you scroll: a line travels from 2021 to today, drawing
 * each bar as it passes, while the whole chart slides sideways. That leaves every month wide enough to read on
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
  const unit = Math.max(Math.min(22, (width || 390) / 18.5), (width * 2.2) / TOTAL);
  const full = unit * TOTAL;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const at = useTransform(scrollYProgress, marks, route);
  const head = useTransform(at, (m) => m * unit);
  // The view itself travels the whole way, while the line crosses it from the left edge to the right.
  const slide = useTransform(at, (m) => (-Math.max(0, full - width) * (m - START)) / (TOTAL - START));
  const line = useTransform(() => head.get() + slide.get());
  const clip = useTransform(head, (x) => `inset(0 ${Math.max(0, full - x)}px 0 0)`);

  const [now, setNow] = useState(START);
  const [told, setTold] = useState(0);
  useMotionValueEvent(at, "change", (m) => {
    setNow(Math.min(TOTAL - 1, Math.floor(m)));
    setTold(Math.max(0, stops.findLastIndex((t) => t <= m + 0.001)));
  });
  const gloss = glosses[told];
  const running = runningIn(now);
  const newest = newestRepos(now);

  return (
    <div ref={ref} className="trip">
      <div className="trip-pin">
        <div className="trip-now" aria-hidden="true">
          <div className="trip-when">
            <p className="trip-month" data-peak={now === month(peak.at) ? "" : undefined}>{monthName(now)}</p>
            <p className="trip-count">
              <span className="font-mono text-fg">{running}</span> {running === 1 ? "thing" : "things"} going on
            </p>
          </div>
          <div className="gloss" data-type={gloss.type}>
            <div key={gloss.name} className="gloss-in">
              <p className="gloss-name">{gloss.name}</p>
              <p className="gloss-head">{gloss.head}</p>
              <p className="gloss-text">{gloss.text}</p>
            </div>
          </div>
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
              <div key={t.label} data-type={t.type} className="trip-lane" style={{ "--rows": rows } as React.CSSProperties}>
                <h3 className="trip-label">{t.label}</h3>
                <div className="trip-window">
                  <motion.div className="trip-canvas trip-grid" style={{ x: slide, width: full, "--year": `${unit * 12}px` } as never}>
                    <Bars items={t.items} rows={rows} unit={unit} ghost />
                    <motion.div className="trip-drawn" style={{ clipPath: clip }}>
                      <Bars items={t.items} rows={rows} unit={unit} slide={slide} active={gloss.name} />
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            );
          })}

          <div className="trip-lane trip-lane-sites" data-type="code">
            <h3 className="trip-label">
              GitHub projects <span className="trip-sites">{reposBy(now)}</span>
            </h3>
            <p className="trip-newest" aria-hidden="true">{newest.join(", ")}</p>
            <div className="trip-window" aria-hidden="true">
              <motion.div className="trip-canvas trip-grid" style={{ x: slide, width: full, "--year": `${unit * 12}px` } as never}>
                <motion.div className="trip-drawn" style={{ clipPath: clip }}>
                  {repoStarts.map((m) => (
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
function Bars({ items, rows, unit, slide, active, ghost = false }: { items: Item[]; rows: number; unit: number; slide?: MotionValue<number>; active?: string; ghost?: boolean }) {
  return (
    <ul className="trip-bars" data-ghost={ghost ? "" : undefined} aria-hidden={ghost || undefined}>
      {items.map((b) => {
        const { from, to } = span(b);
        const event = b.end === undefined;
        const inside = !event && fits(b.name, to - from);
        return (
          <li key={b.name} data-on={b.name === active ? "" : undefined} style={{ top: `${((b.row - 1) / rows) * 100}%`, height: `${100 / rows}%`, left: from * unit, width: (to - from) * unit }}>
            {event ? <span className="trip-dot" /> : <span className="trip-bar" data-now={b.end === null ? "" : undefined} />}
            {!ghost && (
              <>
                {inside && slide ? (
                  <HeldName name={b.name} slide={slide} left={from * unit} room={(to - from) * unit} />
                ) : (
                  <span className="trip-name">{b.name}</span>
                )}
                <span className="sr-only">
                  , {monthName(from)}
                  {event || to - from === 1 ? "" : ` to ${b.end ? monthName(to - 1) : "now"}`}
                  {b.gloss && `. ${b.gloss.head}. ${b.gloss.text}`}
                </span>
              </>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** A name inside a long bar. It holds at the left edge of the view while its bar slides past, so the bar is never anonymous. */
function HeldName({ name, slide, left, room }: { name: string; slide: MotionValue<number>; left: number; room: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useTransform(slide, (s) => Math.max(0, Math.min(-s - left, room - (ref.current?.offsetWidth ?? 0) - 8)));
  return (
    <motion.span ref={ref} className="trip-name" data-in="" style={{ x }}>
      {name}
    </motion.span>
  );
}

"use client";

import { motion } from "motion/react";
import { month, monthName, repoStarts, peak, repoStats, TOTAL, tracks, years } from "@/data/initiative";
import { useScrollFx } from "@/lib/useMotionOk";

const pct = (n: number) => `${((n / TOTAL) * 100).toFixed(2)}%`;

const ease = [0.22, 1, 0.36, 1] as const;
const lane = { hide: {}, show: { transition: { staggerChildren: 0.07 } } };
const row = { hide: {}, show: {} };
const grow = { hide: { clipPath: "inset(0 100% 0 0 round 6px)" }, show: { clipPath: "inset(0 0% 0 0 round 6px)", transition: { duration: 0.8, ease } } };
const pop = { hide: { scale: 0, rotate: 45 }, show: { scale: 1, rotate: 45, transition: { duration: 0.45, ease } } };
const fade = { hide: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.5, delay: 0.1 } } };

const rise = { hide: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } };

/** The whole timeline at once, for reduced motion and screens too short to pin. Timeline is the scrolling version. */
export default function TimelineChart() {
  const fx = useScrollFx();
  return (
    <div className="once">
        <div className="once-years" aria-hidden="true">
          {years.map((y) => (
            <span key={y}>{y}</span>
          ))}
        </div>
        {tracks.map((t) => (
          <div key={t.label} data-type={t.type} className="once-track">
            <div className="once-head">
              <h3 className="font-medium">{t.label}</h3>
              <p className="mt-1 text-sm leading-snug text-muted">{t.summary}</p>
            </div>
            <motion.ul
              className="once-lane"
              variants={lane}
              initial="hide"
              animate={fx ? undefined : "show"}
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <li aria-hidden="true" className="once-peak" style={{ left: pct(month(peak.at)), width: pct(1) }} />
              {t.items.map((b) => {
                const from = month(b.start);
                const event = b.end === undefined;
                const to = event ? from + 1 : b.end ? month(b.end) + 1 : TOTAL;
                // Long bars carry their name; short ones have it alongside, on the side with room (.once-name)
                const inside = !event && to - from >= 36;
                const side = inside ? "in" : from < 42 ? "right" : "left";
                return (
                  <motion.li
                    key={b.name}
                    variants={row}
                    className="once-row"
                    style={{ "--from": pct(from), "--to": pct(to), "--w": `${(b.name.length * 0.56 + 1.4).toFixed(1)}em` } as never}
                  >
                    {event ? (
                      <motion.span variants={pop} className="once-dot" style={{ left: pct(from + 0.5) }} />
                    ) : (
                      <motion.span
                        variants={grow}
                        className="once-bar"
                        data-now={b.end === null ? "" : undefined}
                        style={{ left: pct(from), width: pct(to - from) }}
                      />
                    )}
                    <motion.span
                      variants={fade}
                      className="once-name"
                      data-side={side}
                    >
                      {b.name}
                    </motion.span>
                    <span className="sr-only">
                      , {monthName(from)}
                      {event ? "" : ` to ${b.end ? monthName(month(b.end)) : "now"}`}
                    </span>
                  </motion.li>
                );
              })}
            </motion.ul>
          </div>
        ))}
        <div className="once-track" data-type="code">
          <div className="once-head">
            <h3 className="font-medium">GitHub projects</h3>
            <p className="mt-1 text-sm leading-snug text-muted">One square for each project, in the month I started it</p>
            <dl className="once-stats">
              {repoStats.map((x) => (
                <div key={x.label}>
                  <dt>{x.label}</dt>
                  <dd>{x.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <motion.div
            className="once-lane once-sites"
            aria-hidden="true"
            variants={lane}
            initial="hide"
            animate={fx ? undefined : "show"}
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <span className="once-peak" style={{ left: pct(month(peak.at)), width: pct(1) }} />
            {repoStarts.map((m) => (
              <motion.span key={m.at} variants={rise} className="once-stack" style={{ left: pct(month(m.at)), width: pct(1) }}>
                {Array.from({ length: m.n }, (_, i) => (
                  <span key={i} />
                ))}
              </motion.span>
            ))}
          </motion.div>
        </div>
    </div>
  );
}

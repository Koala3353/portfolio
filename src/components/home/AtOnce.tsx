"use client";

import { motion } from "motion/react";
import RichText from "@/components/RichText";
import { grades, pagesSites, peak, tracks, years } from "@/data/initiative";
import { useScrollFx } from "@/lib/useMotionOk";

const TOTAL = years.length * 12;
const month = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return (y - years[0]) * 12 + m - 1;
};
const pct = (n: number) => `${((n / TOTAL) * 100).toFixed(2)}%`;
const spoken = (ym: string) =>
  new Date(`${ym}-15T00:00:00Z`).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

const ease = [0.22, 1, 0.36, 1] as const;
const lane = { hide: {}, show: { transition: { staggerChildren: 0.07 } } };
const row = { hide: {}, show: {} };
const grow = { hide: { clipPath: "inset(0 100% 0 0 round 6px)" }, show: { clipPath: "inset(0 0% 0 0 round 6px)", transition: { duration: 0.8, ease } } };
const pop = { hide: { scale: 0, rotate: 45 }, show: { scale: 1, rotate: 45, transition: { duration: 0.45, ease } } };
const fade = { hide: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.5, delay: 0.1 } } };

const rise = { hide: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } };

const thisYear = String(years.at(-1));
const siteStats = [
  { value: pagesSites.count, label: "live now" },
  { value: pagesSites.started.filter((m) => m.at.startsWith(thisYear)).reduce((n, m) => n + m.n, 0), label: `started in ${thisYear}` },
  { value: pagesSites.publicCode, label: "with public code" },
];

/** School, work, competitions and leadership as overlapping bars on one time axis, then the grades. */
export default function AtOnce() {
  const fx = useScrollFx();
  return (
    <>
      <div className="once">
        <div className="once-years" aria-hidden="true">
          {years.map((y) => (
            <span key={y}>{y}</span>
          ))}
        </div>
        {tracks.map((t) => (
          <div key={t.label} className="once-track">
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
                // Long bars carry their name; short ones have it alongside, on the side with room
                const inside = !event && to - from >= 36;
                const right = !inside && from < 24;
                return (
                  <motion.li key={b.name} variants={row} className="once-row">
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
                      data-in={inside ? "" : undefined}
                      style={inside ? { left: pct(from) } : right ? { left: pct(to) } : { right: pct(TOTAL - from) }}
                    >
                      {b.name}
                    </motion.span>
                    <span className="sr-only">
                      , {spoken(b.start)}
                      {event ? "" : ` to ${b.end ? spoken(b.end) : "now"}`}
                    </span>
                  </motion.li>
                );
              })}
            </motion.ul>
          </div>
        ))}
        <div className="once-track">
          <div className="once-head">
            <h3 className="font-medium">Websites on GitHub Pages</h3>
            <p className="mt-1 text-sm leading-snug text-muted">One square for each site, in the month I started it</p>
            <dl className="once-stats">
              {siteStats.map((x) => (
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
            {pagesSites.started.map((m) => (
              <motion.span key={m.at} variants={rise} className="once-stack" style={{ left: pct(month(m.at)), width: pct(1) }}>
                {Array.from({ length: m.n }, (_, i) => (
                  <span key={i} />
                ))}
              </motion.span>
            ))}
          </motion.div>
        </div>
        <p className="once-note">
          <span className="once-key" aria-hidden="true" />
          <span>
            <span className="font-mono text-sm text-accent">{peak.label}.</span> <RichText text={peak.body} />
          </span>
        </p>
      </div>

      <dl className="grade-strip">
        {grades.map((g) => (
          <div key={g.value}>
            <dt className="order-2 mt-3 text-sm leading-relaxed text-muted">{g.label}</dt>
            <dd className="order-1 font-display text-[clamp(2.5rem,4.6vw,4rem)] leading-none tabular">{g.value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

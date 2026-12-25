"use client";

import { useRef } from "react";
import { motion, useScroll } from "motion/react";
import Reveal from "@/components/Reveal";
import RichText from "@/components/RichText";
import { lanes, pagesSites, peak, years, type Entry } from "@/data/initiative";
import { useScrollFx } from "@/lib/useMotionOk";

const lastYear = (e: Entry) => (e.to === null ? Infinity : (e.to ?? e.from));

/**
 * Year by year, everything that ran side by side: what was new, and what was still going from before.
 * The line on the left fills as you scroll, and each year's squares count what was on at the time.
 */
export default function AtOnce() {
  const ref = useRef<HTMLOListElement>(null);
  const fx = useScrollFx();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 65%"] });

  return (
    <>
      <Reveal className="pages-count">
        <p className="pages-num">{pagesSites.count}</p>
        <p className="pages-text">
          <span className="font-medium text-fg">websites live on GitHub Pages</span>, including student organization
          portals, tools I use myself and this portfolio. The code for {pagesSites.publicCode} of them is public.
        </p>
        <p className="pages-dots" aria-hidden="true">
          {Array.from({ length: pagesSites.count }, (_, i) => (
            <span key={i} />
          ))}
        </p>
      </Reveal>
      <div className="yr-heads" aria-hidden="true">
        {lanes.map((l) => (
          <span key={l.label}>{l.label}</span>
        ))}
      </div>
      <ol ref={ref} className="yrs">
        <li aria-hidden="true" className="yr-line">
          <motion.span style={fx ? { scaleY: scrollYProgress } : undefined} />
        </li>
        {years.map((y) => {
          const cells = lanes.map((l) => ({
            label: l.label,
            fresh: l.entries.filter((e) => e.from === y),
            still: l.entries.filter((e) => e.from < y && lastYear(e) >= y),
          }));
          const fresh = cells.reduce((n, c) => n + c.fresh.length, 0);
          const still = cells.reduce((n, c) => n + c.still.length, 0);
          return (
            <li key={y} className="yr">
              <div className="yr-side">
                <h3 className="yr-num">{y}</h3>
                <p className="yr-dots" aria-hidden="true">
                  {Array.from({ length: fresh + still }, (_, i) => (
                    <span key={i} data-new={i >= still ? "" : undefined} />
                  ))}
                </p>
              </div>
              <Reveal className="yr-cells">
                {cells.map((c) => (
                  <div key={c.label} className="yr-cell" data-empty={c.fresh.length + c.still.length ? undefined : ""}>
                    <h4 className="yr-label">{c.label}</h4>
                    {c.fresh.length > 0 && (
                      <ul className="grid gap-2.5">
                        {c.fresh.map((e) => (
                          <li key={e.name}>
                            {e.big && <span className="yr-big">{e.big}</span>}
                            <span className="yr-name">{e.name}</span>
                            {e.note && <span className="yr-note">{e.note}</span>}
                          </li>
                        ))}
                      </ul>
                    )}
                    {c.still.length > 0 && (
                      <p className="yr-still">
                        <span className="sr-only">Still going: </span>
                        <span aria-hidden="true">+ </span>
                        {c.still.map((e) => e.name).join(", ")}
                      </p>
                    )}
                  </div>
                ))}
              </Reveal>
            </li>
          );
        })}
      </ol>
      <Reveal className="yr-peak">
        <p>
          <span className="font-mono text-sm text-accent">{peak.label}.</span> <RichText text={peak.body} />
        </p>
      </Reveal>
    </>
  );
}

"use client";

import Reveal from "@/components/Reveal";
import RichText from "@/components/RichText";
import { grades, peak, siteStats } from "@/data/initiative";
import { usePinOk } from "@/lib/useMotionOk";
import Timeline from "./Timeline";
import TimelineChart from "./TimelineChart";

/** The timeline, then the busiest month, the website count and the grades. */
export default function AtOnce() {
  const pin = usePinOk();
  return (
    <>
      {pin ? <Timeline /> : <TimelineChart />}
      <Reveal className="once-after">
        <p className="once-note">
          <span className="once-key" aria-hidden="true" />
          <span>
            <span className="font-mono text-sm text-accent">{peak.label}.</span> <RichText text={peak.body} />
          </span>
        </p>
        {pin && (
          <div>
            <h3 className="font-medium">Websites on GitHub Pages</h3>
            <dl className="once-stats">
              {siteStats.map((x) => (
                <div key={x.label}>
                  <dt>{x.label}</dt>
                  <dd>{x.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </Reveal>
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

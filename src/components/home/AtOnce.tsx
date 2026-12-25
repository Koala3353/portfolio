"use client";

import Reveal from "@/components/Reveal";
import RichText from "@/components/RichText";
import { examResults, grades, peak } from "@/data/initiative";
import { usePinOk } from "@/lib/useMotionOk";
import Timeline from "./Timeline";
import TimelineChart from "./TimelineChart";
import TimelineKey from "./TimelineKey";

/** The timeline, then the busiest month, the entrance exam results and the grades. */
export default function AtOnce() {
  const pin = usePinOk();
  return (
    <>
      <TimelineKey className={pin ? "trip-key-out" : ""} />
      {pin ? <Timeline /> : <TimelineChart />}
      <Reveal className="once-after">
        <p className="once-note">
          <span className="once-key" aria-hidden="true" />
          <span>
            <span className="font-mono text-sm text-accent">{peak.label}.</span> <RichText text={peak.body} />
          </span>
        </p>
      </Reveal>
      <Reveal className="exam-pair">
        {examResults.map((x) => (
          <div key={x.value} className="exam-card">
            <p className="exam-value">{x.value}</p>
            <h3 className="mt-5 max-w-[22ch] font-display text-[clamp(1.5rem,2.4vw,2.125rem)] leading-[1.1]">{x.title}</h3>
            <p className="mt-4 max-w-[44ch] leading-relaxed text-muted">
              <RichText text={x.note} />
            </p>
          </div>
        ))}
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

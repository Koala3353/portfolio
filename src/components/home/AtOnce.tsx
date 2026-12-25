"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import RichText from "@/components/RichText";
import { examResults, glosses, grades, peak } from "@/data/initiative";
import { usePhone, usePinOk } from "@/lib/useMotionOk";
import ShortTimeline from "./ShortTimeline";
import Timeline from "./Timeline";
import TimelineChart from "./TimelineChart";
import TimelineKey from "./TimelineKey";

/** The timeline, then the busiest month, the entrance exam results and the grades. */
export default function AtOnce() {
  const pin = usePinOk();
  const phone = usePhone();
  const [full, setFull] = useState(false);
  const short = phone && !full;
  return (
    <>
      <div className={short ? "flex flex-col" : undefined}>
      {phone && (
        <button type="button" className={`btn btn-secondary ${short ? "order-1 mt-6 self-start" : "mb-6"}`} aria-expanded={full} onClick={() => setFull(!full)}>
          {full ? "Show the short version" : "See the full timeline"}
        </button>
      )}
      {!short && <TimelineKey />}
      {short ? (
        <ShortTimeline />
      ) : pin ? (
        <Timeline />
      ) : (
        <>
          <TimelineChart />
          <ul className="gloss-list" aria-label="What each one means">
            {glosses.map((g) => (
              <li key={g.name} className="gloss" data-type={g.type}>
                <p className="gloss-name">{g.name}</p>
                <p className="gloss-head">{g.head}</p>
                <p className="gloss-text">{g.text}</p>
              </li>
            ))}
          </ul>
        </>
      )}
      </div>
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

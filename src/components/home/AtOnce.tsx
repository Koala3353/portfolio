"use client";

import Reveal from "@/components/Reveal";
import RichText from "@/components/RichText";
import ProjectPeek from "@/components/projects/ProjectPeek";
import type { Project } from "@/data/projects";
import { grades, peak, publicSites, siteStats } from "@/data/initiative";
import { usePinOk } from "@/lib/useMotionOk";
import Timeline from "./Timeline";
import TimelineChart from "./TimelineChart";

const siteYears = [...new Set(publicSites.map((s) => s.at.slice(0, 4)))].reverse();

/** The timeline, then the busiest month, every public website by name, and the grades. */
export default function AtOnce({ projects }: { projects: Project[] }) {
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
      </Reveal>
      <Reveal className="sites">
        <div>
          <h3 className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[1.05]">Websites on GitHub Pages</h3>
          {pin && (
            <dl className="once-stats">
              {siteStats.map((x) => (
                <div key={x.label}>
                  <dt>{x.label}</dt>
                  <dd>{x.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <div>
          {siteYears.map((y) => (
            <div key={y} className="sites-year">
              <h4 className="font-mono text-sm text-subtle">{y}</h4>
              <ul>
                {publicSites
                  .filter((s) => s.at.startsWith(y))
                  .reverse()
                  .map((s) => {
                    const project = projects.find((p) => p.slug === s.slug);
                    return (
                      <li key={s.name}>
                        {project ? (
                          <ProjectPeek project={project} className="site-chip">
                            {s.name}
                          </ProjectPeek>
                        ) : (
                          <span className="site-chip">{s.name}</span>
                        )}
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </div>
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

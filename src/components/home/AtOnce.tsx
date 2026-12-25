"use client";

import Reveal from "@/components/Reveal";
import RichText from "@/components/RichText";
import ProjectPeek from "@/components/projects/ProjectPeek";
import type { Project } from "@/data/projects";
import { grades, peak, repos, repoStats } from "@/data/initiative";
import { usePinOk } from "@/lib/useMotionOk";
import Timeline from "./Timeline";
import TimelineChart from "./TimelineChart";
import TimelineKey from "./TimelineKey";

const [latest, ...earlier] = [...new Set(repos.map((r) => r.at.slice(0, 4)))].reverse();

/** The timeline, then the busiest month, the GitHub projects by name, and the grades. */
export default function AtOnce({ projects }: { projects: Project[] }) {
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
      <Reveal className="sites">
        <div>
          <h3 className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[1.05]">GitHub projects</h3>
          {pin && (
            <dl className="once-stats">
              {repoStats.map((x) => (
                <div key={x.label}>
                  <dt>{x.label}</dt>
                  <dd>{x.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <div>
          <Year year={latest} projects={projects} />
          <details className="group mt-4">
            <summary className="inline-flex min-h-11 cursor-pointer items-center text-sm text-accent hover:text-accent-hover">
              <span className="group-open:hidden">
                Show {earlier.at(-1)} to {earlier[0]}
              </span>
              <span className="hidden group-open:inline">Show less</span>
            </summary>
            <div className="mt-2">
              {earlier.map((y) => (
                <Year key={y} year={y} projects={projects} />
              ))}
            </div>
          </details>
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

/** One year's projects by name, newest first. */
function Year({ year, projects }: { year: string; projects: Project[] }) {
  return (
    <div className="sites-year">
      <h4 className="font-mono text-sm text-subtle">{year}</h4>
      <ul>
        {repos
          .filter((r) => r.at.startsWith(year))
          .reverse()
          .map((r) => {
            const project = projects.find((p) => p.slug === r.slug);
            return (
              <li key={r.name}>
                {project ? (
                  <ProjectPeek project={project} className="site-chip">
                    {r.name}
                  </ProjectPeek>
                ) : (
                  <span className="site-chip">{r.name}</span>
                )}
              </li>
            );
          })}
      </ul>
    </div>
  );
}

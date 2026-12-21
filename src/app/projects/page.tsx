import type { Metadata } from "next";
import PageCloser from "@/components/PageCloser";
import RmcDiagram from "@/components/projects/RmcDiagram";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import ScrollTitle from "@/components/motion/ScrollTitle";
import EarlierWork from "@/components/projects/EarlierWork";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectFilter from "@/components/projects/ProjectFilter";
import ProblemStrike from "@/components/projects/ProblemStrike";
import { eras, featuredProjects, projects } from "@/data/projects";

const CUTOFF = "2024";
const PROBLEMS = ["he-venue-explorer", "rmc-platform", "leads-applicant-portal", "mahjong-leaderboard", "pop-portal", "celadon-rose-sale-system"];
const problemProjects = PROBLEMS.map((s) => projects.find((p) => p.slug === s)).filter((p) => p !== undefined);
const recent = projects.filter((p) => p.year >= CUTOFF);
const earlier = projects.filter((p) => p.year < CUTOFF);
const earlierYears = `${earlier.at(-1)?.year}-${earlier[0]?.year}`;

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Web apps, AI tools, Discord bots, and utilities built by Keene Xander Brigado from 2021 to today, with source code and live demos.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        status={`${projects.length} projects since 2021`}
        title="Projects"
        intro={`The ${featuredProjects.length} I'd show first, then everything since ${CUTOFF}. My Discord bot work from ${earlierYears.replace("-", " to ")} is at the bottom.`}
      />

      <section aria-labelledby="rmc-title" className="container-page pb-24 md:pb-32">
        <div className="section-head">
          <p className="status-line">The one I&apos;d talk about in an interview</p>
          <ScrollTitle id="rmc-title">
            Ritual Matcha, from <span className="em-serif">spreadsheets</span>{" "}to one system
          </ScrollTitle>
          <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-muted">
            Ritual Matcha supplies matcha to 500+ cafés in the Philippines, and its orders, stock and sales lived in more
            than ten Google Sheets that kept disagreeing. As an intern, I noticed the dashboards were already taking two
            minutes to load, so I proposed one database. The founders put me in charge, and it went live in September
            2026, about two months later, with no new hires and no new software spend.
          </p>
        </div>
        <Reveal className="mt-10">
          <RmcDiagram />
        </Reveal>
      </section>

      <section aria-labelledby="problems-title" className="container-page pb-24 md:pb-32">
        <div className="section-head">
          <p className="status-line">How most of these started</p>
          <ScrollTitle id="problems-title">
            Problems I went <span className="em-serif">looking</span>{" "}for
          </ScrollTitle>
          <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-muted">
            Most of my projects began with something that wasn&apos;t working for the people around me. I noticed it
            and built the fix.
          </p>
        </div>
        <ProblemStrike projects={problemProjects} />
      </section>

      <section aria-labelledby="start-here" className="container-page pb-20">
        <div className="section-head">
          <p className="status-line">The {featuredProjects.length} I&apos;d show first</p>
          <ScrollTitle id="start-here">
            Start <span className="em-serif">here</span>
          </ScrollTitle>
        </div>
        <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.05} className={i === 0 ? "lg:col-span-2" : undefined}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="all-projects" className="container-page pb-16">
        <div className="section-head mb-10">
          <p className="status-line">{recent.length} projects, newest first</p>
          <ScrollTitle id="all-projects">
            Everything since {CUTOFF}
          </ScrollTitle>
        </div>
        <ProjectFilter projects={recent} />
      </section>

      <section aria-label="Earlier work" className="container-page pb-24">
        <EarlierWork projects={earlier} years={earlierYears} />
      </section>

      <section aria-labelledby="timeline-title" className="container-page pb-28">
        <div className="section-head">
          <p className="status-line">Year by year</p>
          <ScrollTitle id="timeline-title">
            How the work <span className="em-serif">changed</span>
          </ScrollTitle>
        </div>
        <ol className="mt-10 divide-y divide-line border-t border-fg border-b border-b-line">
          {eras.map((e) => {
            const count = projects.filter((p) => p.year === e.year).length;
            return (
              <Reveal as="li" key={e.year} className="grid gap-3 py-8 md:grid-cols-12 md:gap-8">
                <p className="font-mono text-sm text-subtle md:col-span-3">
                  <time className="block font-display text-4xl not-italic leading-none text-fg">{e.year}</time>
                  {e.label && <span className="mt-2 block">{e.label}</span>}
                </p>
                <p className="max-w-[65ch] text-lg leading-relaxed text-muted md:col-span-7">{e.subtitle}</p>
                <p className="tabular font-mono text-sm text-subtle md:col-span-2 md:text-right">
                  {count} {count === 1 ? "project" : "projects"}
                </p>
              </Reveal>
            );
          })}
        </ol>
      </section>

      <PageCloser
        id="projects-cta"
        words={[{ t: "Got" }, { t: "a" }, { t: "process" }, { t: "that" }, { t: "still" }, { t: "runs" }, { t: "on" }, { t: "spreadsheets?", em: true }]}
        body="Tell me what it is. Email is the fastest way to reach me, and my experience page has the context behind these projects."
        links={[
          { href: "/experience", label: "See my experience" },
          { href: "/contact", label: "Start a project" },
        ]}
      />
    </>
  );
}

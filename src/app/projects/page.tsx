import type { Metadata } from "next";
import Link from "next/link";
import BtnArrow from "@/components/ui/BtnArrow";
import { pageMeta } from "@/lib/site";
import PageCloser from "@/components/PageCloser";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import DriftRow from "@/components/motion/DriftRow";
import ScrollTitle from "@/components/motion/ScrollTitle";
import EarlierWork from "@/components/projects/EarlierWork";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectFilter from "@/components/projects/ProjectFilter";
import { eras, projects } from "@/data/projects";

const CUTOFF = "2024";
const PICKS = ["he-venue-explorer", "leads-applicant-portal", "mahjong-leaderboard", "pop-portal", "celadon-rose-sale-system", "kandama-market-entry-model"];
const picks = PICKS.map((s) => projects.find((p) => p.slug === s)).filter((p) => p !== undefined);
const recent = projects.filter((p) => p.year >= CUTOFF);
const earlier = projects.filter((p) => p.year < CUTOFF);
const earlierYears = `${earlier.at(-1)?.year}-${earlier[0]?.year}`;

export const metadata: Metadata = pageMeta(
  "Business systems, web app and AI projects",
  "Business systems, web apps, AI tools and automations built by Keene Brigado since 2021, with what was broken, how it was fixed, live demos and source code.",
  "/projects",
);

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        status={`${projects.length} projects since 2021`}
        title="Projects"
        intro="Most of these began with something that wasn't working for me or the people around me. The best six come after the Ritual Matcha case study, and everything else is below them."
      />

      <section aria-labelledby="rmc-title" className="container-page pb-20 md:pb-28">
        <Reveal>
          <Link href="/projects/ritual-matcha" className="case-teaser group">
            <span className="min-w-0">
              <span className="status-line block">Case study · 2026</span>
              <h2 id="rmc-title" className="mt-3 text-[clamp(2.25rem,4.6vw,3.75rem)] leading-none">
                Ritual Matcha, from <span className="em-serif">spreadsheets</span>{" "}to one system
              </h2>
              <span className="mt-4 block max-w-[54ch] text-lg leading-relaxed text-muted">
                A supplier to 500+ cafés ran on more than ten Google Sheets that kept disagreeing. I proposed one
                database, was put in charge of it, and had it live in about two months.
              </span>
              <span className="btn btn-primary mt-7">
                Read the case study
                <BtnArrow />
              </span>
            </span>
            <span className="case-teaser-fig">
              <span className="case-teaser-before">10+ sheets</span>
              <span className="mark case-teaser-after">1 database</span>
              <span className="mt-3 text-sm text-muted">0 records lost in the move</span>
            </span>
          </Link>
        </Reveal>
      </section>

      <section aria-labelledby="problems-title" className="container-page pb-20 md:pb-28">
        <div className="section-head">
          <p className="status-line">The {picks.length} I&apos;d show first</p>
          <ScrollTitle id="problems-title">
            Problems I went <span className="em-serif">looking</span>{" "}for
          </ScrollTitle>
        </div>
        <DriftRow className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3" label="featured projects">
          {picks.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={(i % 3) * 0.05}>
              <ProjectCard project={p} strike />
            </Reveal>
          ))}
        </DriftRow>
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
        <ol className="divide-y divide-line border-t border-fg border-b border-b-line">
          {eras.map((e) => {
            const count = projects.filter((p) => p.year === e.year).length;
            return (
              <Reveal as="li" key={e.year} className="grid gap-x-8 gap-y-2 py-5 md:grid-cols-12 md:items-baseline">
                <p className="font-mono text-sm text-subtle md:col-span-3">
                  <time className="mr-4 font-display text-3xl not-italic leading-none text-fg">{e.year}</time>
                  {e.label && <span>{e.label}</span>}
                </p>
                <p className="max-w-[65ch] leading-relaxed text-muted md:col-span-7">{e.subtitle}</p>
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

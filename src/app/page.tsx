import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, GithubLogo } from "@phosphor-icons/react/dist/ssr";
import Reveal from "@/components/Reveal";
import HomeHero from "@/components/home/HomeHero";
import ChangeStory from "@/components/home/ChangeStory";
import ScrollIn from "@/components/motion/ScrollIn";
import ScrollWords from "@/components/motion/ScrollWords";
import ScrollTitle from "@/components/motion/ScrollTitle";
import ShotParallax from "@/components/motion/ShotParallax";
import WordBand from "@/components/motion/WordBand";
import LaneTabs from "@/components/home/LaneTabs";
import Traits from "@/components/home/Traits";
import OnStage from "@/components/home/OnStage";
import ProblemFix from "@/components/projects/ProblemFix";
import ProjectPeek from "@/components/projects/ProjectPeek";
import CopyEmailButton from "@/components/contact/CopyEmailButton";
import BtnArrow from "@/components/ui/BtnArrow";
import { basePath, site } from "@/lib/site";
import { caseStudies, alsoBuilt, paths, workWithMe } from "@/data/home";
import { projects, type Project } from "@/data/projects";
import { testimonials } from "@/data/testimonials";
import { achievementGroups } from "@/data/achievements";

export const metadata: Metadata = {
  title: { absolute: site.title },
  description: site.description,
};

const studies = caseStudies.map((c) => {
  const project = projects.find((p) => p.slug === c.slug);
  if (!project) throw new Error(`Home case study "${c.slug}" does not match any project slug`);
  return { ...c, project };
});

const projectBySlug = (slug: string) => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) throw new Error(`Home path project "${slug}" does not match any project slug`);
  return p;
};

/** The five case competitions, each with the first sentence of its description as context. */
const topWins = achievementGroups[0].items.slice(0, 5).map((w) => ({ ...w, context: w.description.split(/(?<=\.)\s/)[0] }));
const quote = testimonials.find((t) => t.name === "Melvin Martinez") ?? testimonials[0];

const also = alsoBuilt.map(projectBySlug);

const lanes = paths.map((p) => ({
  id: p.id,
  title: p.title,
  kicker: p.kicker,
  body: p.body,
  proof: [...p.proof],
  work: p.work.map(projectBySlug),
}));



function Shot({ project }: { project: Project }) {
  if (!project.image) return null;
  return (
    <ShotParallax className="shot">
      <Image
        src={`${basePath}${project.image}`}
        alt={`Screenshot of ${project.title}`}
        width={1600}
        height={900}
        sizes="(min-width: 640px) 50vw, 100vw"
      />
    </ShotParallax>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
      {project.preview && (
        <a
          href={project.preview}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 font-medium text-accent link-underline"
        >
          {project.previewLabel ?? "Live demo"} <ArrowUpRight aria-hidden className="size-4" />
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 link-underline"
        >
          <GithubLogo aria-hidden className="size-4" /> Source
        </a>
      )}
      <Link href={`/projects#${project.slug}`} className="inline-flex min-h-11 items-center gap-1.5 text-muted link-underline">
        Details
      </Link>
    </div>
  );
}

export default function HomePage() {
  const [lead, ...others] = studies;

  return (
    <>
      <HomeHero />

      {/* Results: the pitch opens with what I have done, freelancing at 13 first */}
      <section aria-labelledby="changed-title" className="container-page pb-24 md:pb-32">
        <Reveal className="section-head">
          <p className="status-line">Results</p>
          <ScrollTitle id="changed-title">
            Six things I&apos;ve <span className="em-serif">built</span>{" "}or fixed
          </ScrollTitle>
        </Reveal>
        <ChangeStory />
        <Link href="/experience" className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm text-muted link-underline">
          How each one happened <ArrowRight aria-hidden className="size-4" />
        </Link>
      </section>

      {/* How I work: the habits behind the numbers */}
      <section aria-labelledby="traits-title" className="container-page pb-24 md:pb-32">
        <Traits />
      </section>

      {/* Selected work: real screenshots, one figure each */}
      <section aria-labelledby="work-title" className="container-page pb-24 md:pb-32">
        <Reveal className="section-head md:flex md:items-end md:justify-between md:gap-10">
          <div>
            <p className="status-line">{projects.length} projects since 2021</p>
            <ScrollTitle id="work-title">
              Selected work
            </ScrollTitle>
            <p className="mt-4 max-w-[58ch] leading-relaxed text-muted">
              Each of these started with something that wasn&apos;t working, whether it was 152 room calendars checked
              one by one, a camp run on separate forms, or a recruitment event that needed a reason for people to stay
              at the mahjong tables. In every case, I spotted the problem first and then built the fix.
            </p>
          </div>
          <Link
            href="/projects"
            className="mt-4 inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-medium text-accent link-underline md:mt-0"
          >
            All {projects.length} projects <ArrowRight aria-hidden className="size-4" />
          </Link>
        </Reveal>

        {lead && (
          <ScrollIn>
            <article className="surface shot-card grid overflow-hidden lg:grid-cols-12">
              <div className="shot-lead min-w-0 lg:col-span-7">
                <Shot project={lead.project} />
              </div>
              <div className="flex min-w-0 flex-col p-6 md:p-8 lg:col-span-5">
                <p className="font-mono text-xs text-subtle">
                  {lead.project.year} · {lead.project.category}
                </p>
                <h3 className="mt-2 font-display text-4xl leading-none">{lead.project.title}</h3>
                {lead.project.problem ? (
                  <ProblemFix project={lead.project} showResult={false} className="mt-5" />
                ) : (
                  <p className="mt-4 text-sm leading-relaxed text-muted">{lead.blurb ?? lead.project.description}</p>
                )}
                {lead.impact && (
                  <p className="mt-6 flex items-baseline gap-3 border-t border-line pt-5">
                    <span className="mark tabular font-mono text-3xl">{lead.impact}</span>
                    <span className="text-sm text-muted">{lead.impactLabel}</span>
                  </p>
                )}
                <div className="mt-auto pt-6">
                  <ProjectLinks project={lead.project} />
                </div>
              </div>
            </article>
          </ScrollIn>
        )}

        <ul className="mt-5 grid gap-5 sm:grid-cols-2">
          {others.map((c) => (
            <li key={c.slug}>
              <ScrollIn className="h-full">
              <article className="surface shot-card flex h-full flex-col overflow-hidden">
                <Shot project={c.project} />
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-xs text-subtle">
                    {c.project.year} · {c.project.category}
                  </p>
                  <h3 className="mt-2 font-display text-3xl leading-none">{c.project.title}</h3>
                  {c.project.problem ? (
                    <ProblemFix project={c.project} size="sm" showResult={false} className="mt-4" />
                  ) : (
                    <p className="mt-3 text-sm leading-relaxed text-muted">{c.blurb ?? c.project.description}</p>
                  )}
                  {c.impact && (
                    <p className="mt-4 flex items-baseline gap-2">
                      <span className="tabular font-mono text-xl">{c.impact}</span>
                      <span className="text-sm text-muted">{c.impactLabel}</span>
                    </p>
                  )}
                  <div className="mt-auto pt-4">
                    <ProjectLinks project={c.project} />
                  </div>
                </div>
              </article>
              </ScrollIn>
            </li>
          ))}
        </ul>

        <Reveal className="mt-10">
          <p className="status-line">Also built</p>
          <ul className="ruled-list mt-3 grid md:grid-cols-2 md:gap-x-10">
            {also.map((w) => (
              <li key={w.slug}>
                <ProjectPeek project={w} className="group flex min-h-12 w-full items-center justify-between gap-4 py-2 text-left">
                  <span className="font-medium transition-colors group-hover:text-accent">{w.title}</span>
                  <span className="flex items-center gap-2 font-mono text-xs text-subtle">
                    {w.year} · {w.category}
                    <ArrowUpRight aria-hidden className="size-4" />
                  </span>
                </ProjectPeek>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>


      <WordBand words={["business systems", "operations", "automation"]} />

      {/* The three lanes, as doors */}
      <section aria-labelledby="paths-title" className="container-page pb-24 md:pb-32">
        <Reveal className="section-head">
          <p className="status-line">Three lanes</p>
          <ScrollTitle id="paths-title">
            What I&apos;ve done in each lane
          </ScrollTitle>
          <p className="mt-4 max-w-[55ch] leading-relaxed text-muted">
            Find the one you&apos;re hiring for. Each lists what I did and what I shipped.
          </p>
        </Reveal>
        <LaneTabs lanes={lanes} />
        <Link
          href="/services"
          className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent link-underline"
        >
          What I can do for your team <ArrowRight aria-hidden className="size-4" />
        </Link>
      </section>

      {/* Competitions: photos from the stage, then the placements */}
      <section aria-labelledby="stage-title" className="container-page pb-24 md:pb-32">
        <div className="section-head">
          <p className="status-line">Competitions</p>
          <ScrollTitle id="stage-title">
            Team leader in every case <span className="em-serif">competition</span>{" "}I&apos;ve entered
          </ScrollTitle>
        </div>
        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <OnStage />
          </div>
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <h3 className="status-line">Placements</h3>
            <ul className="ruled-list mt-3">
              {topWins.map((w, i) => (
                <li key={w.title} className="win-row flex items-baseline justify-between gap-4 py-3" style={{ "--i": i } as React.CSSProperties}>
                  <span>
                    <span className="block font-medium">{w.title}</span>
                    <span className="mt-1 block text-sm leading-snug text-muted">{w.context}</span>
                    <time dateTime={w.dateTime} className="mt-1 block font-mono text-xs text-subtle">
                      {w.date}
                    </time>
                  </span>
                  <span className="shrink-0 font-mono text-sm">{w.placement}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/experience#competitions"
              className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium link-underline"
            >
              Every competition result <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* One recommendation, set large */}
      <section aria-label="What others say" className="container-page pb-24 md:pb-32">
        <ScrollIn>
            <figure className="quote-block">
              <blockquote>&ldquo;{quote.excerpt}&rdquo;</blockquote>
              <figcaption className="mt-5 text-sm text-muted">
                <span className="font-medium text-fg">{quote.name}</span>, {quote.title}. {quote.relationship}.
              </figcaption>
              <Link
                href="/testimonials"
                className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent link-underline"
              >
                Read recommendations <ArrowRight aria-hidden className="size-4" />
              </Link>
            </figure>
        </ScrollIn>
      </section>

      {/* Work with me: client projects, second audience */}
      <section aria-labelledby="clients-title" className="container-page pb-24 md:pb-32">
        <ScrollIn>
        <div className="clients">
          <div>
            <p className="status-line">Client projects</p>
            <ScrollTitle id="clients-title">
              {workWithMe.title}
            </ScrollTitle>
            <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-muted">{workWithMe.body}</p>
            <Link href="/contact" className="btn btn-primary mt-8">
              Start a project
              <BtnArrow />
            </Link>
          </div>
          <ul className="clients-list">
            {workWithMe.kinds.map((k, i) => (
              <li key={k}>
                <span className="font-mono text-xs text-subtle">0{i + 1}</span>
                <span>{k}</span>
              </li>
            ))}
          </ul>
        </div>
        </ScrollIn>
      </section>

      {/* Close: a big serif line and the email in a big pill */}
      <section aria-labelledby="cta-title" className="container-page pb-16 md:pb-24">
        <div className="closer">
          <ScrollWords
            id="cta-title"
            className="closer-title"
            words={[
              { t: "Hiring" }, { t: "for" }, { t: "business" }, { t: "systems," }, { t: "operations" }, { t: "or" },
              { t: "automation?", em: true },
            ]}
          />
          <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-muted">
            Email is the fastest way to reach me. If you&apos;d rather start with the résumé, it&apos;s one page.
          </p>
          <div className="closer-pill">
            <a href={`mailto:${site.email}`} className="closer-email">
              {site.email}
            </a>
            <CopyEmailButton email={site.email} />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href={site.resume} download className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium link-underline">
              Download résumé
            </a>
            <Link href="/services" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium link-underline">
              For recruiters <ArrowUpRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

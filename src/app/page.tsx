import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, GithubLogo } from "@phosphor-icons/react/dist/ssr";
import Reveal from "@/components/Reveal";
import HomeHero from "@/components/home/HomeHero";
import ChangeStory from "@/components/home/ChangeStory";
import DriftRow from "@/components/motion/DriftRow";
import ScrollIn from "@/components/motion/ScrollIn";
import ScrollWords from "@/components/motion/ScrollWords";
import ScrollTitle from "@/components/motion/ScrollTitle";
import ShotParallax from "@/components/motion/ShotParallax";
import WordBand from "@/components/motion/WordBand";
import LaneTabs from "@/components/home/LaneTabs";
import Answers from "@/components/home/Answers";
import AtOnce from "@/components/home/AtOnce";
import OnStage from "@/components/home/OnStage";
import ProblemFix from "@/components/projects/ProblemFix";
import CopyEmailButton from "@/components/contact/CopyEmailButton";
import BtnArrow from "@/components/ui/BtnArrow";
import { basePath, pageUrl, site } from "@/lib/site";
import { caseStudies, paths, workWithMe } from "@/data/home";
import { projects, type Project } from "@/data/projects";
import { testimonials } from "@/data/testimonials";

export const metadata: Metadata = {
  title: { absolute: site.title },
  description: site.description,
  alternates: { canonical: pageUrl("/") },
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

const quote = testimonials.find((t) => t.name === "Melvin Martinez") ?? testimonials[0];

const lanes = paths.map((p) => ({
  id: p.id,
  title: p.title,
  kicker: p.kicker,
  body: p.body,
  proof: [...p.proof],
  contests: [...p.contests],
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

      {/* The answers a visitor came for, before anything they have to scroll through */}
      <section aria-labelledby="answers-title" className="container-page pb-24 md:pb-32">
        <div className="section-head">
          <ScrollTitle slide id="answers-title">
            What you&apos;d <span className="em-serif">ask</span>{" "}me first
          </ScrollTitle>
        </div>
        <Answers />
      </section>

      {/* The hook: initiative, one place at a time */}
      <section aria-labelledby="moves-title" className="container-page pb-24 md:pb-32">
        <div className="section-head">
          <p className="status-line">Before and after</p>
          <ScrollTitle slide id="moves-title" className="section-title section-title-xl">
            I don&apos;t <span className="em-serif">wait</span>{" "}to be asked
          </ScrollTitle>
          <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-muted">
            Most of these places were getting by on forms, shared sheets or somebody&apos;s manual work when I came in.
            Here&apos;s what they use now.
          </p>
        </div>
        <ChangeStory />
        <Link href="/experience" className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm text-muted link-underline">
          How each one happened <ArrowRight aria-hidden className="size-4" />
        </Link>
      </section>

      {/* A manager says the same thing */}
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

      <WordBand words={["systems consulting", "systems operations", "business analysis"]} />

      {/* The three lanes, as doors */}
      <section aria-labelledby="paths-title" className="container-page pb-24 md:pb-32">
        <Reveal className="section-head">
          <p className="status-line">Open to remote work</p>
          <ScrollTitle slide id="paths-title">
            Roles I&apos;m <span className="em-serif">looking</span>{" "}for
          </ScrollTitle>
          <p className="mt-4 max-w-[55ch] leading-relaxed text-muted">
            Pick one to see the projects and competition results I already have in it.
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

      {/* Work with me: client projects, second audience */}
      <section aria-labelledby="clients-title" className="container-page pb-24 md:pb-32">
        <ScrollIn>
        <div className="clients">
          <div>
            <p className="status-line">For businesses</p>
            <ScrollTitle slide id="clients-title">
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

      {/* Selected work: real screenshots, one figure each */}
      <section aria-labelledby="work-title" className="container-page pb-24 md:pb-32">
        <Reveal className="section-head md:flex md:items-end md:justify-between md:gap-10">
          <div>
            <p className="status-line">A few of the {projects.length} on this site</p>
            <ScrollTitle slide id="work-title">
              Selected work
            </ScrollTitle>
            <p className="mt-4 max-w-[58ch] leading-relaxed text-muted">
              Finding a free room on campus used to mean checking 152 calendars one by one, so that&apos;s where this starts.
              The others are for club treasurers, mahjong players, a market entry and splitting the bill after dinner.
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

        <div className="mt-5">
        <DriftRow tablets toLeft className="grid gap-5 lg:grid-cols-4" label="selected work">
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
        </DriftRow>
        </div>

      </section>

      {/* All at once: the load he carried, and the grades that held */}
      <section aria-labelledby="once-title" className="container-page pb-24 md:pb-32">
        <div className="section-head">
          <p className="status-line">2021 to now</p>
          <ScrollTitle slide id="once-title">
            School, clients and competitions, <span className="em-serif">side by side</span>
          </ScrollTitle>
          <p className="mt-5 max-w-[68ch] text-lg leading-relaxed text-muted">
            My clients, competitions and student teams all happened around school. The grades are at the end.
          </p>
        </div>
        <AtOnce />
      </section>

      {/* Competitions: photos from the stage */}
      <section aria-labelledby="stage-title" className="container-page pb-24 md:pb-32">
        <div className="section-head">
          <p className="status-line">Competitions</p>
          <ScrollTitle slide id="stage-title">
            Leading case competition <span className="em-serif">teams</span>
          </ScrollTitle>
          <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-muted">
            I&apos;ve been the team leader in every one I&apos;ve entered.
          </p>
        </div>
        <div className="mt-12">
          <OnStage />
        </div>
        <Link
          href="/experience#competitions"
          className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent link-underline"
        >
          Every competition result <ArrowRight aria-hidden className="size-4" />
        </Link>
      </section>

      {/* Close: a big serif line and the email in a big pill */}
      <section aria-labelledby="cta-title" className="container-page pb-16 md:pb-24">
        <div className="closer">
          <ScrollWords
            id="cta-title"
            className="closer-title"
            words={[
              { t: "Tell" }, { t: "me" }, { t: "what" }, { t: "needs" }, { t: "fixing.", em: true },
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

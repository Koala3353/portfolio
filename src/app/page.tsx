import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, GithubLogo } from "@phosphor-icons/react/dist/ssr";
import Reveal from "@/components/Reveal";
import HomeHero from "@/components/home/HomeHero";
import Ledger from "@/components/home/Ledger";
import ScrollTitle from "@/components/motion/ScrollTitle";
import ShotParallax from "@/components/motion/ShotParallax";
import WordBand from "@/components/motion/WordBand";
import LaneDoors from "@/components/home/LaneDoors";
import CopyEmailButton from "@/components/contact/CopyEmailButton";
import BtnArrow from "@/components/ui/BtnArrow";
import { basePath, site } from "@/lib/site";
import { caseStudies, alsoBuilt, paths } from "@/data/home";
import { projects, type Project } from "@/data/projects";
import { testimonials } from "@/data/testimonials";
import { headlineWins } from "@/data/achievements";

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

const topWins = headlineWins;
const quote = testimonials.find((t) => t.name === "Melvin Martinez") ?? testimonials[0];

const also = alsoBuilt.map(projectBySlug);

const lanes = paths.map((p) => ({
  id: p.id,
  title: p.title,
  kicker: p.kicker,
  body: p.body,
  proof: [...p.proof],
  work: p.work.map((slug) => {
    const w = projectBySlug(slug);
    return { slug: w.slug, title: w.title, year: w.year, href: w.preview ?? `/projects#${w.slug}`, external: !!w.preview };
  }),
}));

/*
  DRAFT for "Work with me", waiting on Keene's OK before it moves into src/data/home.ts.
  Every claim restates src/data (experience.ts: Klick n Code; about.ts: closed the studio in 2026; projects.ts).
*/
const workWithMe = {
  title: "Need a system built for your business?",
  body: "I founded a dev studio at 13 and built for 30+ clients in the US, UK and Singapore before closing it in 2026. The jobs I like best start with a team that runs on spreadsheets that no longer agree with each other.",
  kinds: [
    "One database and web portal in place of a pile of spreadsheets",
    "Internal tools for orders, stock, bookings and applications",
    "Reports and messages that run on their own, in Apps Script or n8n",
  ],
};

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

      {/* What I changed: before and after, figures in mono, the "after" highlighted */}
      <section aria-labelledby="changed-title" className="container-page pb-24 md:pb-32">
        <Reveal className="section-head">
          <p className="status-line">Before → after</p>
          <ScrollTitle id="changed-title">
            What I changed
          </ScrollTitle>
        </Reveal>
        <Reveal>
          <Ledger />
        </Reveal>
        <Link href="/experience" className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm text-muted link-underline">
          How each one happened <ArrowRight aria-hidden className="size-4" />
        </Link>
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
              Booking a room at my university meant checking 152 calendars, so I built one search. Also a lifting log
              that works with no signal, two money apps I use myself, and a Mac app that puts weather and a pet on
              your desktop.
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
          <Reveal>
            <article className="surface shot-card grid overflow-hidden lg:grid-cols-12">
              <div className="shot-lead min-w-0 lg:col-span-7">
                <Shot project={lead.project} />
              </div>
              <div className="flex min-w-0 flex-col p-6 md:p-8 lg:col-span-5">
                <p className="font-mono text-xs text-subtle">
                  {lead.project.year} · {lead.project.category}
                </p>
                <h3 className="mt-2 font-display text-4xl leading-none">{lead.project.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">{lead.blurb ?? lead.project.description}</p>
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
          </Reveal>
        )}

        <ul className="mt-5 grid gap-5 sm:grid-cols-2">
          {others.map((c, i) => (
            <Reveal as="li" key={c.slug} delay={i * 0.04}>
              <article className="surface shot-card flex h-full flex-col overflow-hidden">
                <Shot project={c.project} />
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-xs text-subtle">
                    {c.project.year} · {c.project.category}
                  </p>
                  <h3 className="mt-2 font-display text-3xl leading-none">{c.project.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{c.blurb ?? c.project.description}</p>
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
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-10">
          <p className="status-line">Also built</p>
          <ul className="ruled-list mt-3 grid md:grid-cols-2 md:gap-x-10">
            {also.map((w) => (
              <li key={w.slug}>
                <a
                  href={w.preview ?? w.github ?? `/projects#${w.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-12 items-center justify-between gap-4 py-2"
                >
                  <span className="font-medium transition-colors group-hover:text-accent">{w.title}</span>
                  <span className="flex items-center gap-2 font-mono text-xs text-subtle">
                    {w.year} · {w.category}
                    <ArrowUpRight aria-hidden className="size-4" />
                  </span>
                </a>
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
        <LaneDoors lanes={lanes} />
        <Link
          href="/services"
          className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent link-underline"
        >
          What I can do for your team <ArrowRight aria-hidden className="size-4" />
        </Link>
      </section>

      {/* Social proof: one recommendation and the top placements */}
      <section aria-labelledby="proof-title" className="container-page pb-24 md:pb-32">
        <h2 id="proof-title" className="sr-only">
          What others say
        </h2>
        <div className="grid gap-12 md:grid-cols-12 md:items-start">
          <Reveal className="md:col-span-7">
            <figure className="quote-block">
              <blockquote>&ldquo;{quote.excerpt}&rdquo;</blockquote>
              <figcaption className="mt-5 text-sm text-muted">
                <span className="font-semibold text-fg">{quote.name}</span>, {quote.title}. {quote.relationship}.
              </figcaption>
              <Link
                href="/testimonials"
                className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent link-underline"
              >
                Read recommendations <ArrowRight aria-hidden className="size-4" />
              </Link>
            </figure>
          </Reveal>
          <Reveal delay={0.04} className="md:col-span-5">
            <h3 className="status-line">Competitions</h3>
            <ul className="ruled-list mt-3">
              {topWins.map((w) => (
                <li key={w.title} className="flex items-baseline justify-between gap-4 py-3">
                  <span>
                    <span className="block font-medium">{w.title}</span>
                    <time dateTime={w.dateTime} className="block font-mono text-xs text-subtle">
                      {w.date}
                    </time>
                  </span>
                  <span className="shrink-0 font-mono text-sm">{w.placement}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/achievements"
              className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium link-underline"
            >
              All achievements <ArrowRight aria-hidden className="size-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Work with me: client projects, second audience */}
      <section aria-labelledby="clients-title" className="container-page pb-24 md:pb-32">
        <Reveal className="clients">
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
        </Reveal>
      </section>

      {/* Close: a big serif line and the email in a big pill */}
      <section aria-labelledby="cta-title" className="container-page pb-16 md:pb-24">
        <Reveal className="closer">
          <h2 id="cta-title" className="closer-title">
            Hiring for business systems, operations or <span className="em-serif">automation</span>?
          </h2>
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
        </Reveal>
      </section>
    </>
  );
}

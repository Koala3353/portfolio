import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, DownloadSimple } from "@phosphor-icons/react/dist/ssr";
import PageCloser from "@/components/PageCloser";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import ScrollTitle from "@/components/motion/ScrollTitle";
import BtnArrow from "@/components/ui/BtnArrow";
import CopyEmailButton from "@/components/services/CopyEmailButton";
import { pageMeta, site } from "@/lib/site";
import { testimonials } from "@/data/testimonials";
import { availability, lookingFor, quickFacts, reasons, recruiterSummary, services } from "@/data/services";

export const metadata: Metadata = pageMeta(
  "For recruiters hiring in systems and operations",
  "A 30-second overview of Keene Brigado for recruiters, with availability, hours, results in systems consulting, operations and business analysis, and a résumé.",
  "/services",
);

// The supervisor's recommendation: the one a recruiter weighs most
const quote = testimonials.find((t) => t.name === "Melvin Martinez")!;

const tones = ["sage", "slate", "clay"] as const;

export default function ServicesPage() {
  return (
    <>
      <PageHeader status="For recruiters, in 30 seconds" title="What I'd bring to your team" intro={recruiterSummary}>
        <div className="flex flex-wrap gap-3">
          <a href={site.resume} download className="btn btn-primary">
            <DownloadSimple aria-hidden />
            Download résumé
            <BtnArrow />
          </a>
          <Link href="/contact" className="btn btn-secondary">
            Get in touch
          </Link>
          <CopyEmailButton email={site.email} />
        </div>
      </PageHeader>

      {/* What kind of hire: the first thing a recruiter asks */}
      <section id="availability" aria-labelledby="avail-title" className="container-page scroll-mt-28 pb-24 md:pb-32">
        <div className="section-head">
          <p className="status-line">Availability</p>
          <ScrollTitle id="avail-title">
            What I can take on <span className="em-serif">now</span>
          </ScrollTitle>
        </div>
        <Reveal>
          <dl className="avail-list mt-10">
            {availability.rows.map((r) => (
              <div key={r.label} className="avail-row">
                <dt>{r.label}</dt>
                <dd>{r.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* Proof first: four numbers from the résumé */}
      <section aria-labelledby="facts-title" className="container-page pb-24 md:pb-32">
        <div className="section-head">
          <p className="status-line">The short version</p>
          <ScrollTitle id="facts-title">
            Four numbers from my <span className="em-serif">résumé</span>
          </ScrollTitle>
        </div>
        <dl className="fact-strip">
          {quickFacts.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.05} className="fact">
              <dt className="order-2 mt-4 text-[0.9375rem] leading-relaxed text-muted">
                <span className="status-line mb-2 block">{f.kicker}</span>
                {f.label}
              </dt>
              <dd className="order-1 tabular font-display text-[clamp(3rem,5vw,4.5rem)] leading-none">{f.value}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section aria-label="Recommendation" className="container-page pb-24 md:pb-32">
        <Reveal as="article" className="rec">
          <blockquote>
            <p className="font-display text-[clamp(1.875rem,3.4vw,2.875rem)] leading-[1.15]">&ldquo;{quote.excerpt}&rdquo;</p>
          </blockquote>
          <div>
            <p className="font-medium">{quote.name}</p>
            <p className="mt-1 text-sm text-muted">{quote.title}. {quote.relationship}.</p>
            <Link href="/testimonials" className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent link-underline">
              Read recommendations <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* The offer: three lanes */}
      <section aria-labelledby="bring" className="container-page pb-24 md:pb-32">
        <div className="section-head md:flex md:items-end md:justify-between md:gap-10">
          <div>
            <p className="status-line">{lookingFor.workMode}</p>
            <ScrollTitle id="bring">
              Three things I can <span className="em-serif">own</span>
            </ScrollTitle>
          </div>
          <p className="mt-4 max-w-[40ch] text-muted md:mt-0">{lookingFor.headline}</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} as="article" delay={i * 0.06} className="offer" tone={tones[i]}>
              <p className="font-mono text-xs text-muted">0{i + 1}</p>
              <h3 className="mt-3 font-display text-[clamp(2rem,3vw,2.75rem)] leading-none">{s.title}</h3>
              <p className="mt-4 leading-relaxed text-muted">{s.description}</p>
              <ul className="mt-6 grid gap-2 border-t border-line pt-5 text-sm">
                {s.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
                    {h}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How I work */}
      <section aria-labelledby="why" className="container-page pb-24 md:pb-32">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-16">
          <div className="md:sticky md:top-28 md:self-start">
            <p className="status-line">Why me</p>
            <ScrollTitle id="why">
              Why work <span className="em-serif">with</span>{" "}me
            </ScrollTitle>
            <Link href="/experience" className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent link-underline">
              See every role <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          <ol className="ruled">
            {reasons.map((r, i) => (
              <Reveal as="li" key={r.title} className="ruled-row grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 py-8">
                <span className="pt-2 font-mono text-sm text-subtle">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-[clamp(1.75rem,2.8vw,2.375rem)] leading-[1.05]">{r.title}</h3>
                  <p className="mt-3 max-w-[60ch] text-lg leading-relaxed text-muted">{r.description}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <PageCloser
        id="next"
        words={[{ t: "Let's" }, { t: "talk.", em: true }]}
        body="Email is the fastest way to reach me. The résumé is one page if you'd rather start there."
        links={[
          { href: site.resume, label: "Download résumé", download: true },
          { href: "/projects", label: "See the projects" },
        ]}
      />
    </>
  );
}

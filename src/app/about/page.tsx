import type { Metadata } from "next";
import PageCloser from "@/components/PageCloser";
import PageHeader from "@/components/PageHeader";
import Image from "next/image";
import RichText from "@/components/RichText";
import Reveal from "@/components/Reveal";
import ScrollTitle from "@/components/motion/ScrollTitle";
import ShotParallax from "@/components/motion/ShotParallax";
import { pageMeta, basePath } from "@/lib/site";
import Link from "next/link";
import { aboutIntro, education, facts, skillGroups, story } from "@/data/about";
import { traits } from "@/data/home";
import { certifications } from "@/data/experience";
import { academicHonors } from "@/data/achievements";

export const metadata: Metadata = pageMeta(
  "About me and my background",
  "Keene Xander Brigado fixes the systems businesses run on. Business systems at Ritual Matcha and Management Engineering at Ateneo de Manila University, Philippines.",
  "/about",
);

export default function AboutPage() {
  return (
    <>
      <PageHeader status="Manila, Philippines · open to remote roles" title="About" intro={aboutIntro} />

      <section aria-labelledby="story-heading" className="container-page pb-24 md:pb-32">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-20">
          <div>
            <div className="section-head">
              <p className="status-line">How I got here</p>
              <ScrollTitle id="story-heading">
                <span className="em-serif">Background</span>
              </ScrollTitle>
            </div>
            <ol className="story-chapters">
              {story.map((s) => (
                <Reveal as="li" key={s.title} className="story-chapter">
                  <p className="story-figure">{s.figure}</p>
                  <div>
                    <h3 className="font-display text-[clamp(1.75rem,3vw,2.375rem)] leading-[1.05]">{s.title}</h3>
                    <p className="mt-3 max-w-[62ch] text-lg leading-relaxed text-muted"><RichText text={s.body} /></p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <figure className="stage-photo">
              <ShotParallax className="stage-shot aspect-[4/3]">
                <Image
                  src={`${basePath}/competitions/bpi-datawave-pitch.webp`}
                  alt="Keene's team presenting a slide titled Right the first time to a room of judges"
                  width={1200}
                  height={726}
                  sizes="(min-width: 1024px) 22rem, 100vw"
                />
              </ShotParallax>
              <figcaption className="mt-3 text-sm text-muted">
                Pitching at the BPI DataWave 2026 finals, one of 5 teams out of 200+.
              </figcaption>
            </figure>
            <dl className="ruled mt-8">
              {facts.map((f) => (
                <div key={f.label} className="ruled-row">
                  <dt className="font-mono text-xs text-subtle">{f.label}</dt>
                  <dd className="mt-1">{f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section aria-labelledby="habits-heading" className="container-page pb-24 md:pb-32">
        <div className="section-head">
          <p className="status-line">The habits behind the work</p>
          <ScrollTitle id="habits-heading">
            How I <span className="em-serif">work</span>
          </ScrollTitle>
        </div>
        <ol className="grid grid-cols-1 border-t border-fg md:grid-cols-2">
          {traits.map((t, i) => (
            <Reveal as="li" key={t.title} delay={(i % 2) * 0.06} className="habit">
              <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[1.05]">{t.title}</h3>
              <p className="mt-3 max-w-[52ch] leading-relaxed text-muted"><RichText text={t.body} /></p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section aria-labelledby="skills-heading" className="container-page pb-24 md:pb-32">
        <div className="section-head">
          <p className="status-line">What I work with</p>
          <ScrollTitle id="skills-heading">
            Skills and <span className="em-serif">tools</span>
          </ScrollTitle>
        </div>
        <div className="grid grid-cols-1 border-t border-fg md:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.06} className="skill-col">
              <p className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-display text-3xl leading-none">{g.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li key={item} className="rounded-full border border-line px-3 py-1.5 font-mono text-xs text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="edu-heading" className="container-page pb-24 md:pb-32">
        <div className="section-head">
          <p className="status-line">Where I study, and what I&apos;ve earned</p>
          <ScrollTitle id="edu-heading">
            Education and <span className="em-serif">certifications</span>
          </ScrollTitle>
        </div>
        <ol className="ruled">
          {education.map((e) => (
            <Reveal as="li" key={e.school} className="ruled-row grid grid-cols-1 gap-3 py-8 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
              <p className="font-mono text-sm text-subtle tabular">{e.period}</p>
              <div>
                <h3 className="font-display text-3xl leading-[1.05]">{e.school}</h3>
                <p className="mt-2 text-muted">{e.program}</p>
                {e.highlight && (
                  <p className="mt-3">
                    <span className="mark text-sm">{e.highlight}</span>
                  </p>
                )}
                {e.details && (
                  <ul className="mt-4 max-w-[65ch] list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-subtle">
                    {e.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </ol>

        <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-14">
          <div>
            <h3 className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[1.05]">Admission honors</h3>
            <ul className="ruled mt-6">
              {academicHonors.map((h) => (
                <Reveal as="li" key={h.title} className="ruled-row">
                  <p className="font-mono text-sm text-subtle tabular">{h.date}</p>
                  <p className="mt-2">
                    <span className="mark text-sm">{h.placement}</span> <span className="ml-1 font-medium">{h.title}</span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{h.description}</p>
                </Reveal>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[1.05]">
              Certifications <span className="font-mono text-sm text-subtle">{certifications.length}</span>
            </h3>
            <ul className="ruled mt-6">
              {certifications.map((c) => (
                <Reveal as="li" key={c.name} className="ruled-row grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4">
                  <span>
                    <span className="block font-medium leading-snug">{c.name}</span>
                    <span className="mt-1 block text-sm text-muted">{c.issuer}</span>
                  </span>
                  <span className="font-mono text-sm text-subtle tabular">{c.date}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-12 text-muted">
          Roles, leadership and competition results are all on{" "}
          <Link href="/experience" className="text-fg link-underline">
            my experience timeline
          </Link>
          .
        </p>
      </section>

      <PageCloser
        id="about-cta"
        words={[{ t: "Want" }, { t: "to" }, { t: "know" }, { t: "more?", em: true }]}
        body="The projects show the work itself. If you'd rather just ask, email me."
        links={[
          { href: "/projects", label: "See the projects" },
          { href: "/experience", label: "Every role" },
        ]}
      />
    </>
  );
}

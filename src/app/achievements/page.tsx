import type { Metadata } from "next";
import PageCloser from "@/components/PageCloser";
import PageHeader from "@/components/PageHeader";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import ScrollTitle from "@/components/motion/ScrollTitle";
import ShotParallax from "@/components/motion/ShotParallax";
import { basePath } from "@/lib/site";
import {
  achievementGroups,
  achievementStats,
  featuredAchievements,
  type Achievement,
} from "@/data/achievements";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Case competition, robotics, hackathon, and academic results, from national semifinals to the FIRST LEGO League Open European Championship.",
};

function Meta({ a }: { a: Achievement }) {
  return (
    <p className="font-mono text-sm text-subtle">
      <time dateTime={a.dateTime}>{a.date}</time>
      {a.location && <> · {a.location}</>}
      {a.role && <> · {a.role}</>}
    </p>
  );
}

export default function AchievementsPage() {
  const [lead, ...rest] = featuredAchievements;

  return (
    <>
      <PageHeader
        status="Competitions, hackathons and academics"
        title="Achievements"
        intro="I've competed for years, from international robotics championships to national and international case competitions, and in most of them I led the team."
      >
        <dl className="grid grid-cols-2 gap-x-8 gap-y-4 md:grid-cols-4">
          {achievementStats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse border-t border-fg pt-4">
              <dt className="mt-2 text-sm text-muted">{s.label}</dt>
              <dd className="tabular font-display text-[clamp(2.5rem,5vw,4rem)] leading-none">{s.value}</dd>
            </div>
          ))}
        </dl>
      </PageHeader>

      <section aria-labelledby="highlights" className="container-page pb-20">
        <div className="section-head">
          <p className="status-line">The ones I&apos;d mention first</p>
          <ScrollTitle id="highlights">
            <span className="em-serif">Highlights</span>
          </ScrollTitle>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-2">
          {lead && (
            <Reveal as="article" className="surface flex flex-col justify-between overflow-hidden md:col-span-2 md:row-span-2">
              <ShotParallax className="relative aspect-[16/8] overflow-hidden border-b border-line">
                <Image
                  src={`${basePath}/competitions/bpi-datawave-team.webp`}
                  alt="Keene and five teammates standing in front of the BPI DataWave backdrop"
                  width={900}
                  height={1200}
                  sizes="(min-width: 768px) 66vw, 100vw"
                  className="size-full object-cover object-[50%_30%]"
                />
              </ShotParallax>
              <div className="p-8 md:p-10">
                <p className="mark inline-block text-sm">{lead.placement}</p>
                <h3 className="mt-4 max-w-[22ch] font-display text-[clamp(2rem,3.5vw,3rem)] leading-[1.05]">
                  {lead.title}
                </h3>
                <p className="mt-5 max-w-[55ch] leading-relaxed text-muted">{lead.description}</p>
                <div className="mt-8">
                  <Meta a={lead} />
                </div>
              </div>
            </Reveal>
          )}
          {rest.map((a, i) => (
            <Reveal key={a.title} as="article" delay={0.08 * (i + 1)} className="surface flex flex-col p-6">
              <p className="text-sm font-medium text-accent">{a.placement}</p>
              <h3 className="mt-3 font-display text-[1.75rem] leading-[1.05]">{a.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{a.description}</p>
              <div className="mt-auto pt-5">
                <Meta a={a} />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {achievementGroups.map((group) => {
        const items = group.items.filter((a) => !a.featured);
        return (
          <section
            key={group.id}
            aria-labelledby={`group-${group.id}`}
            className="container-page grid grid-cols-1 gap-6 pb-20 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12 md:pb-28"
          >
            <Reveal className="md:sticky md:top-28 md:self-start">
              <p className="status-line">{items.length} more</p>
              <h2 id={`group-${group.id}`} className="mt-3 text-[clamp(2.25rem,4vw,3.25rem)] leading-[1.02]">
                {group.title}
              </h2>
              <p className="mt-3 max-w-[35ch] leading-relaxed text-muted">{group.subtitle}</p>
            </Reveal>
            <ul className="ruled">
              {items.map((a) => (
                <Reveal as="li" key={a.title} className="ruled-row grid grid-cols-1 gap-1 py-6 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-6">
                  <time dateTime={a.dateTime} className="font-mono text-sm text-subtle sm:pt-1">
                    {a.date}
                  </time>
                  <div>
                    <h3 className="font-display text-2xl leading-[1.1]">{a.title}</h3>
                    <p className="mt-1 text-sm text-fg">
                      <span className="font-medium">{a.placement}</span>
                      {(a.org || a.role || a.location) && (
                        <span className="text-muted">
                          {" "}
                          · {[a.org, a.location, a.role].filter(Boolean).join(" · ")}
                        </span>
                      )}
                    </p>
                    <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-muted">{a.description}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </section>
        );
      })}

      <PageCloser
        id="achievements-cta"
        words={[{ t: "I" }, { t: "lead" }, { t: "the" }, { t: "team," }, { t: "then" }, { t: "build" }, { t: "the" }, { t: "thing.", em: true }]}
        body="I led my team in every case competition on this page. Email is the fastest way to reach me."
        links={[
          { href: "/experience", label: "Leadership roles" },
          { href: "/projects", label: "See the projects" },
        ]}
      />
    </>
  );
}

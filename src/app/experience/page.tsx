import type { Metadata } from "next";
import PageCloser from "@/components/PageCloser";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import ScrollTitle from "@/components/motion/ScrollTitle";
import ExperienceTabs from "@/components/experience/ExperienceTabs";
import { certifications, educationEntries, experience } from "@/data/experience";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Work, consulting, and leadership roles of Keene Xander Brigado, from founding Klick n Code to building operations systems for Ritual Matcha Co.",
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        status={`${experience.length} roles · newest first, scroll back in time`}
        title="Experience"
        intro="I've been building for 5+ years, starting with Discord bots made at home and growing into automation systems and consulting work for real companies. Whatever my role, whether head or core member, I try to leave the system I inherit better than I found it."
      />

      <section aria-labelledby="roles-heading" className="container-page pb-20">
        <h2 id="roles-heading" className="sr-only">
          Roles
        </h2>
        <ExperienceTabs entries={experience} />
      </section>

      <section aria-labelledby="edu-heading" className="container-page pb-20 pt-8 md:pb-28">
        <div className="grid gap-20">
          <div>
            <div className="section-head">
              <p className="status-line">Where I study</p>
              <ScrollTitle id="edu-heading">Education</ScrollTitle>
            </div>
            <ul className="ruled grid md:grid-cols-2 md:gap-x-10">
              {educationEntries.map((e) => (
                <Reveal as="li" key={e.institution} className="ruled-row">
                  <p className="font-mono text-sm text-subtle tabular">{e.period}</p>
                  <h3 className="mt-2 font-display text-3xl leading-[1.05]">{e.institution}</h3>
                  <p className="mt-2 text-muted">{e.degree}</p>
                  {e.note && <p className="mt-3"><span className="mark text-sm">{e.note}</span></p>}
                </Reveal>
              ))}
            </ul>
          </div>
          <div>
            <div className="section-head">
              <p className="status-line">{certifications.length} certificates</p>
              <ScrollTitle id="cert-heading">Certifications</ScrollTitle>
            </div>
            <ul className="ruled grid md:grid-cols-2 md:gap-x-10">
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
      </section>

      <PageCloser
        id="exp-cta"
        words={[{ t: "Need" }, { t: "someone" }, { t: "who" }, { t: "fixes" }, { t: "the" }, { t: "system" }, { t: "they" }, { t: "inherit?", em: true }]}
        body="Email is the fastest way to reach me. The projects page has the work behind these roles."
        links={[
          { href: "/projects", label: "See the projects" },
          { href: "/cv", label: "Read the résumé" },
        ]}
      />
    </>
  );
}

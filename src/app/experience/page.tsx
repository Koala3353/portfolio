import type { Metadata } from "next";
import PageCloser from "@/components/PageCloser";
import PageHeader from "@/components/PageHeader";
import ExperienceTabs from "@/components/experience/ExperienceTabs";
import { experience } from "@/data/experience";
import { achievementStats, competitionResults } from "@/data/achievements";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Work, leadership roles and competition results of Keene Xander Brigado, from founding Klick n Code to building operations systems for Ritual Matcha Co.",
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        status={`${experience.length} roles and ${competitionResults.length} competition results · newest first`}
        title="Experience"
        intro="I've been building for 5+ years, starting with Discord bots made at home and growing into automation systems and consulting work for real companies. Along the way I've competed in case competitions and robotics championships, usually as team leader, so those results sit on the same timeline as the roles."
      >
        <dl className="grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-4">
          {achievementStats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse border-t border-fg pt-4">
              <dt className="mt-2 text-sm text-muted">{s.label}</dt>
              <dd className="tabular font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-none">{s.value}</dd>
            </div>
          ))}
        </dl>
      </PageHeader>

      <section aria-labelledby="roles-heading" className="container-page pb-20">
        <h2 id="roles-heading" className="sr-only">
          Roles
        </h2>
        <ExperienceTabs entries={experience} wins={competitionResults} />
      </section>

      <PageCloser
        id="exp-cta"
        words={[{ t: "Need" }, { t: "someone" }, { t: "who" }, { t: "fixes" }, { t: "the" }, { t: "system" }, { t: "they" }, { t: "inherit?", em: true }]}
        body="Email is the fastest way to reach me, and the projects page has the work behind these roles."
        links={[
          { href: "/projects", label: "See the projects" },
          { href: "/about", label: "Education and skills" },
        ]}
      />
    </>
  );
}

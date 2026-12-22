import type { Metadata } from "next";
import PageCloser from "@/components/PageCloser";
import PageHeader from "@/components/PageHeader";
import ExperienceTabs from "@/components/experience/ExperienceTabs";
import { experience } from "@/data/experience";
import { competitionResults } from "@/data/achievements";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Experience",
  "Work, leadership roles and competition results of Keene Xander Brigado, from founding Klick n Code to building operations systems for Ritual Matcha Co.",
  "/experience",
);

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        status={`${experience.length} roles and ${competitionResults.length} competition results · current work first`}
        title="Experience"
        intro="I've been building for 5+ years, starting with Discord bots made at home and growing into automation systems and consulting work for real companies. Along the way I've competed in case competitions and robotics championships, usually as team leader, so those results sit on the same timeline as the roles."
      />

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

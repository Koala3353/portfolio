import type { Metadata } from "next";
import PageCloser from "@/components/PageCloser";
import PageHeader from "@/components/PageHeader";
import ExperienceTabs from "@/components/experience/ExperienceTabs";
import { experience } from "@/data/experience";
import { competitionResults } from "@/data/achievements";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Work experience and leadership",
  "Work, leadership roles and competition results of Keene Xander Brigado, from founding Klick n Code to building operations systems for Ritual Matcha Co.",
  "/experience",
);

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        status={`${experience.length} roles and ${competitionResults.length} competition results · current work first`}
        title="Experience"
        intro="I started out making Discord bots at home, and 5+ years later I build systems for companies. The timeline also has my case competition and robotics results, most of them as team leader."
      />

      <section aria-labelledby="roles-heading" className="container-page pb-20">
        <h2 id="roles-heading" className="sr-only">
          Roles
        </h2>
        <ExperienceTabs entries={experience} wins={competitionResults} />
      </section>

      <PageCloser
        id="exp-cta"
        words={[{ t: "Hiring" }, { t: "for" }, { t: "a" }, { t: "role" }, { t: "like" }, { t: "these?", em: true }]}
        body="Email me and I'll get back to you. The projects page has the work behind these roles."
        links={[
          { href: "/projects", label: "See the projects" },
          { href: "/about", label: "Education and skills" },
        ]}
      />
    </>
  );
}

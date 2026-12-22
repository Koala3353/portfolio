import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import PageCloser from "@/components/PageCloser";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import ScrollTitle from "@/components/motion/ScrollTitle";
import RmcDiagram from "@/components/projects/RmcDiagram";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Ritual Matcha case study",
  "How I moved a matcha supplier to 500+ cafés off more than ten disagreeing Google Sheets and onto one database in about two months, without losing a record.",
  "/projects/ritual-matcha",
);

// Every fact on this page comes from src/data (experience.ts, projects.ts, about.ts).
const facts = [
  { label: "Client", text: "Ritual Matcha Co., a matcha supplier to 500+ cafés in the Philippines" },
  { label: "My role", text: "Proposed it, then led it, with one intern" },
  { label: "Timeline", text: "About two months, live since September 2026" },
  { label: "Built with", text: "Supabase Postgres, Astro and Cloudflare Workers" },
];

const steps = [
  {
    title: "First, I fixed what was there",
    body: "When I joined in March 2026 as a sales operations intern, scripts loaded slowly and the founders couldn't rely on the numbers. I rebuilt the tools running daily operations and merged 8+ scattered sheets into one working portal. The inventory ledger had to be replaced outright, because its formulas gave wrong stock counts.",
  },
  {
    title: "Then I saw it wouldn't last",
    body: "Even after the repairs, dashboards took two minutes to load, and at the rate the company was growing they would likely start timing out within a year. I proposed moving everything to one central database with a web app on top, and the co-founders approved it and put me in charge.",
  },
  {
    title: "I mapped the data before building",
    body: "I traced every data flow before writing any code. The goal was for each record to be entered once and show up everywhere it was needed, so two sheets could never disagree about the same number again. The founders now make restocking decisions from it.",
  },
  {
    title: "I moved one system at a time",
    body: "Each system moved across only after its records had been checked against the old sheets, and not one record was lost. The old logins used only an ID, which meant anyone could open any portal, so I replaced them with Google sign-in and access based on each person's role.",
  },
  {
    title: "I left it so others can run it",
    body: "AI coding agents wrote much of the code under my direction, and I reviewed it closely. I documented the whole system too, so a future developer, or another agent, can pick it up without me.",
  },
];

const changes = [
  { what: "Where records live", before: "10+ Google Sheets", after: "1 database" },
  { what: "Internal purchase orders, about 20 a week", before: "A week", after: "Same day" },
  { what: "Receiving a delivery", before: "8 minutes", after: "1 minute" },
  { what: "Signing in", before: "An ID anyone could use", after: "Google sign-in, by role" },
  { what: "Extra cost of the move", before: "", after: "No new hires or software spend" },
];

export default function RitualMatchaCaseStudy() {
  return (
    <>
      <PageHeader
        status="Case study · 2026"
        title={
          <>
            Ritual Matcha, from <span className="em-serif">spreadsheets</span>{" "}to one system
          </>
        }
        intro="Orders, stock and sales lived in more than ten Google Sheets that kept disagreeing. Here is how they became one system that now carries 9-figure peso sales (millions in US dollars) and hundreds of transactions a day."
      >
        <dl className="grid grid-cols-2 gap-x-5 gap-y-6 sm:gap-x-8 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="border-t border-fg pt-4">
              <dt className="status-line">{f.label}</dt>
              <dd className="mt-2 text-[0.9375rem] leading-normal sm:text-base sm:leading-relaxed">{f.text}</dd>
            </div>
          ))}
        </dl>
      </PageHeader>

      <section aria-label="Before and after" className="container-page pb-24 md:pb-32">
        <Reveal>
          <RmcDiagram />
        </Reveal>
      </section>

      <section aria-labelledby="how-title" className="container-page pb-24 md:pb-32">
        <div className="section-head">
          <p className="status-line">From intern to lead</p>
          <ScrollTitle id="how-title">
            How it <span className="em-serif">happened</span>
          </ScrollTitle>
        </div>
        <ol className="case-steps">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} className="case-step">
              <span className="pt-1 font-mono text-sm text-subtle">0{i + 1}</span>
              <h3 className="font-display text-[clamp(1.75rem,2.8vw,2.375rem)] leading-[1.05]">{s.title}</h3>
              <p className="max-w-[60ch] text-lg leading-relaxed text-muted">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section aria-labelledby="result-title" className="container-page pb-24 md:pb-32">
        <div className="section-head">
          <p className="status-line">Across both roles, March 2026 to now</p>
          <ScrollTitle id="result-title">
            What <span className="em-serif">changed</span>
          </ScrollTitle>
        </div>
        <ul className="border-t border-fg">
          {changes.map((c) => (
            <Reveal as="li" key={c.what} className="case-change">
              <span className="text-lg">{c.what}</span>
              <span className="font-mono text-muted">
                {c.before && (
                  <>
                    <span className="sr-only">from </span>
                    <s className="decoration-[var(--bad)]">{c.before}</s>
                  </>
                )}
              </span>
              <span>
                {c.before && <span className="sr-only">to </span>}
                <span className="mark font-mono">{c.after}</span>
              </span>
            </Reveal>
          ))}
        </ul>
        <Link href="/projects" className="mt-8 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium link-underline">
          <ArrowLeft aria-hidden className="size-4" /> All projects
        </Link>
      </section>

      <PageCloser
        id="case-cta"
        words={[{ t: "Do" }, { t: "your" }, { t: "spreadsheets" }, { t: "disagree" }, { t: "too?", em: true }]}
        body="Tell me what you're running on now and where it breaks."
        links={[
          { href: "/contact", label: "Start a project" },
          { href: "/experience", label: "See my experience" },
        ]}
      />
    </>
  );
}

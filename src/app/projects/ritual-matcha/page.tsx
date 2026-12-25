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
    title: "Fixing what was there",
    body: "When I joined in March 2026 as a sales operations intern, scripts loaded slowly and the founders couldn't rely on the numbers. I rebuilt the tools running daily operations and merged 8+ scattered sheets into one working portal. The inventory ledger had to be replaced outright, because its formulas gave wrong stock counts.",
  },
  {
    title: "It still wasn't going to last",
    body: "Even after the repairs, dashboards took two minutes to load, and at the rate the company was growing they would likely start timing out within a year. I proposed moving everything to one central database with a web app on top, and the co-founders approved it and put me in charge.",
  },
  {
    title: "Mapping before building",
    body: "I traced where every number came from and where it went before writing any code. I wanted each record entered once and visible everywhere it was needed, so that two sheets couldn't disagree about the same number again. The founders now decide on restocking from it.",
  },
  {
    title: "One system at a time",
    body: "A system only moved across once its records matched the old sheets, and we didn't lose any. I also changed how people sign in. The old logins used just an ID, so anyone could open any portal. Now it's Google sign-in, and what you see depends on your role.",
  },
  {
    title: "Leaving it for the next person",
    body: "AI coding agents wrote much of the code under my direction, and I reviewed it closely. The whole system is documented, so another developer (or another agent) can pick it up without me.",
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
        intro="Orders, stock and sales lived in more than ten Google Sheets that kept disagreeing. They're now one system that carries 9-figure peso sales (millions in US dollars) and hundreds of transactions a day."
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
        <RmcDiagram />
      </section>

      <section aria-labelledby="how-title" className="container-page pb-24 md:pb-32">
        <div className="section-head">
          <p className="status-line">From intern to lead</p>
          <ScrollTitle id="how-title">
            How it <span className="em-serif">happened</span>
          </ScrollTitle>
        </div>
        <ol className="stack">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} className="stack-card case-step">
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

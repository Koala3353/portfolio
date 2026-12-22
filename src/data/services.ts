export const recruiterSummary =
  "I fix the systems businesses run on, usually the ones held together by spreadsheets. I'm looking for a remote role in business systems, operations or automation.";

export const lookingFor = {
  headline: "Open to remote roles in business systems, operations and automation.",
  workMode: "Based in Manila, Philippines (UTC+8).",
  areas: ["Business systems", "Operations", "Automation"],
};

/** What kind of hire Keene is, in plain terms. Graduation year and payment confirmed by Keene (Dec 2026). */
export const availability = {
  short: "Student until 2029, taking part-time remote work now",
  rows: [
    { label: "Studying", text: "Management Engineering at Ateneo de Manila University, graduating in 2029." },
    { label: "Taking now", text: "Part-time remote roles, internships and contract projects, up to 20 hours a week. Full-time from 2029." },
    { label: "Overlap", text: "I'm in Manila (UTC+8), so I share the whole Singapore and Australian working day, UK mornings, and US Eastern mornings, which are my evenings." },
    { label: "Getting paid", text: "I work as an independent contractor and get paid by international bank transfer or GCash, a Philippine mobile wallet." },
  ],
};

export interface Service {
  title: string;
  description: string;
  highlights: string[];
}

export const services: Service[] = [
  {
    title: "Business systems",
    description:
      "One database and web portal in place of scattered spreadsheets. At Ritual Matcha I proposed and led the move off 10+ Google Sheets, delivered in about 2 months with zero data lost.",
    highlights: [
      "SQL (Postgres) and Supabase",
      "Google sign-in and role-based access",
      "Shopify integration",
      "Migrations checked record by record",
    ],
  },
  {
    title: "Operations",
    description:
      "Inventory, purchasing and sales operations for a supplier serving 500+ cafés. I cut purchase-order turnaround from a week to same-day and receiving a delivery from 8 minutes to 1.",
    highlights: [
      "Inventory across 40+ SKUs and 3 locations",
      "Purchase orders and receiving",
      "Sales and restocking dashboards",
      "Mapping a process before changing it",
    ],
  },
  {
    title: "Automation",
    description:
      "I automate the reports and outreach people do by hand. At GoRocky I built an n8n pipeline sending 1,000+ messages a week, and for another client I cut a payroll report from one business day to under 20 minutes.",
    highlights: [
      "Google Apps Script and Python",
      "n8n workflows",
      "Reporting and dashboards",
      "AI coding agents, with everything reviewed and tested",
    ],
  },
];

export const reasons = [
  {
    title: "I build what I recommend",
    description:
      "If I tell you a process needs fixing, I can also build the fix, document it, and hand it over so your team can run it without me.",
  },
  {
    title: "I speak business and code",
    description:
      "I study Management Engineering, so I map a process and talk to the people in it before I build. I've also been shipping software for clients for five years.",
  },
  {
    title: "People use what I build",
    description:
      "Ritual Matcha runs on a system I built. Before that came 30+ clients in the US, UK and Singapore, the first of them when I was 13.",
  },
];

/** Résumé-backed numbers, each with what changed and where. */
export const quickFacts = [
  { kicker: "Ritual Matcha", value: "10+ → 1", label: "Google Sheets merged into one database in about two months, with no records lost" },
  { kicker: "My own studio", value: "30+", label: "Clients in the US, UK and Singapore, won and served on my own through the studio I started at 13" },
  { kicker: "Student leadership", value: "44", label: "People I directed across 6 committees, beating the previous year's recruitment by 24%" },
  { kicker: "BPI DataWave 2026", value: "Top 5", label: "Out of 200+ teams in a data competition run by the Bank of the Philippine Islands, as team leader" },
];

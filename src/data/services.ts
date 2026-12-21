export const recruiterSummary =
  "I fix the systems businesses run on, usually the ones held together by spreadsheets. I'm looking for a remote role in business systems, operations or automation.";

export const lookingFor = {
  headline: "Open to remote roles in business systems, operations and automation.",
  workMode: "Based in Manila, Philippines (UTC+8).",
  areas: ["Business systems", "Operations", "Automation"],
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
      "Reports and outreach that used to be done by hand. At GoRocky I built an n8n pipeline sending 1,000+ messages a week, and for another client I cut a payroll report from one business day to under 20 minutes.",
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
      "Most analysis stops at the slide. I can take a fix from diagnosis to a working system, then hand it over so the team can run it.",
  },
  {
    title: "Comfortable on both sides",
    description:
      "Management Engineering trained me to think in processes and stakeholders. Five years of building trained me to ship.",
  },
  {
    title: "Other people depend on it",
    description:
      "Systems in daily use at a growing supplier, 30+ clients across the US, UK and Singapore since I was 13, and 10 competition placements.",
  },
];

/** Résumé-backed numbers, each with what changed and where. */
export const quickFacts = [
  { kicker: "Ritual Matcha", value: "10+ → 1", label: "Google Sheets merged into one database in about two months, without losing a single record" },
  { kicker: "My own studio", value: "30+", label: "Clients in the US, UK and Singapore, won and served on my own after I started freelancing at 13" },
  { kicker: "Student leadership", value: "44", label: "People I directed across 6 committees, beating the previous year's recruitment by 24%" },
  { kicker: "BPI DataWave 2026", value: "Top 5", label: "Out of 200+ teams in a data competition run by the Bank of the Philippine Islands, as team leader" },
];

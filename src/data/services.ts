export const recruiterSummary =
  "I spot what slows a team down, propose the fix, and lead it until people are using it. I'm looking for a remote role in tech consulting, systems operations or business analysis.";

export const lookingFor = {
  headline: "Open to remote roles in tech consulting, systems operations and business analysis.",
  workMode: "Based in Manila, Philippines (UTC+8).",
  areas: ["Tech consulting", "Systems operations", "Business analysis"],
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
    title: "Systems consulting",
    description:
      "I learn how your team works, propose what should change, and lead the change. At Ritual Matcha I proposed and led the move off 10+ Google Sheets, delivered in about 2 months with zero data lost.",
    highlights: [
      "Mapping a process before changing it",
      "Proposals founders can say yes to",
      "Migrations checked record by record",
      "Access by role, and handover notes",
    ],
  },
  {
    title: "Systems operations",
    description:
      "Inventory, purchasing, reporting and outreach. I cut purchase-order turnaround from a week to same-day and receiving a delivery from 8 minutes to 1, and automated 1,000+ messages a week at GoRocky.",
    highlights: [
      "Inventory across 40+ SKUs and 3 locations",
      "Purchase orders and receiving",
      "Sales and restocking dashboards",
      "Repeat work automated with Apps Script, Python and n8n",
    ],
  },
  {
    title: "Business analysis",
    description:
      "I turn a messy question into numbers a team can decide with. GoRocky's leadership approved a joint venture using the financial model I built, and I've led case teams into national and international semifinals.",
    highlights: [
      "Financial modeling",
      "Market research and entry strategy",
      "SQL, Excel and Power BI",
      "Presenting to founders and judges",
    ],
  },
];

export const reasons = [
  {
    title: "I don't wait to be asked",
    description:
      "If I see a process that needs fixing, I'll tell you, show you a better way and offer to lead it. That's how I went from intern to running Ritual Matcha's systems.",
  },
  {
    title: "I start with the people",
    description:
      "I study Management Engineering, so I map a process and talk to the people in it before I change anything. I can explain the technical side in plain words, too.",
  },
  {
    title: "I see it through",
    description:
      "I can also build the fix, document it, and hand it over so your team can run it without me. I've done that for 30+ clients in the US, UK and Singapore, the first of them when I was 13.",
  },
];

/** Résumé-backed numbers, each with what changed and where. */
export const quickFacts = [
  { kicker: "Ritual Matcha", value: "10+ → 1", label: "Google Sheets merged into one database in about two months, with no records lost" },
  { kicker: "My own studio", value: "30+", label: "Clients in the US, UK and Singapore, won and served on my own through the studio I started at 13" },
  { kicker: "Student leadership", value: "44", label: "People I directed across 6 committees, beating the previous year's recruitment by 24%" },
  { kicker: "BPI DataWave 2026", value: "Top 5", label: "Out of 200+ teams in a data competition run by the Bank of the Philippine Islands, as team leader" },
];

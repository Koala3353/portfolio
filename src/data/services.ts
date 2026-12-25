export const recruiterSummary =
  "I look for what's slowing a team down, and I stay with the fix until people are using it. I'm after a remote role in tech consulting, systems operations or business analysis.";

export const lookingFor = {
  headline: "Open to remote roles in tech consulting, systems operations and business analysis.",
  workMode: "Based in Manila, Philippines (UTC+8).",
  areas: ["Tech consulting", "Systems operations", "Business analysis"],
};

/** What kind of hire Keene is, in plain terms. Graduation year and payment confirmed by Keene (Dec 2026). */
export const availability = {
  short: "Student until 2029, taking remote work now, up to 20 hours a week",
  rows: [
    { label: "Studying", text: "Management Engineering at Ateneo de Manila University, graduating in 2029." },
    { label: "Taking now", text: "Part-time remote roles, internships and contract projects. The 20 hours a week are on top of school and everything I'm already doing. Full-time from 2029." },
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
      "Tell me how your team works today and I'll work out what should change, then lead it. At Ritual Matcha that meant moving the company off 10+ Google Sheets, which took about 2 months and lost no data.",
    highlights: [
      "Mapping a process before changing it",
      "Taking a proposal to the founders",
      "Migrations checked record by record",
      "Access by role, and handover notes",
    ],
  },
  {
    title: "Systems operations",
    description:
      "This is the day-to-day side, like stock, purchasing and reports. At Ritual Matcha, purchase orders went from a week to the same day, and checking in a delivery went from 8 minutes to 1.",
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
      "When a decision needs numbers, I build the model. GoRocky's leadership used one of mine to approve a joint venture. I also lead case competition teams, and we've reached national and international semifinals.",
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
    title: "You'll hear from me early",
    description:
      "If something looks like it's going to break, I'll say so, and I'll usually offer to fix it. That's how I went from intern to running Ritual Matcha's systems.",
  },
  {
    title: "I ask before I build",
    description:
      "My degree mixes business with operations, so I map a process and talk to the people in it before I change anything. I'll explain the technical side in plain words, too.",
  },
  {
    title: "You can run it without me",
    description:
      "I document what I build and hand it over properly. I've been handing work over to clients since I was 13.",
  },
];

/** Résumé-backed numbers, each with what changed and where. */
export const quickFacts = [
  { kicker: "Ritual Matcha", value: "10+ → 1", label: "Google Sheets merged into one database in about two months, with no records lost" },
  { kicker: "My own studio", value: "30+", label: "Clients in the US, UK and Singapore, won and served on my own through the studio I started at 13" },
  { kicker: "Student leadership", value: "44", label: "People I directed across 6 committees, beating the previous year's recruitment by 24%" },
  { kicker: "BPI DataWave 2026", value: "Top 5", label: "Out of 200+ teams in an AI hackathon run by the Bank of the Philippine Islands, as team leader" },
];

import { formatRange, latestRole } from "./experience";
import { quickFacts } from "./services";

/** Resume-backed numbers for the regular home. Same as the For recruiters page. */
export const metrics = quickFacts;

export const stack = [
  "React", "Next.js", "TypeScript", "Python", "SQL", "Supabase", "Shopify",
  "Google Apps Script", "n8n", "Cloudflare", "Claude Code", "Financial Modeling",
  "Market Research", "Process Optimization", "Data Analytics",
] as const;

/** The short stack line in the hero: what Keene builds with most. */
export const heroStack = ["React", "Next.js", "TypeScript", "Python", "SQL", "Supabase", "Apps Script", "n8n"] as const;

/**
 * "What I changed" on the home page: the results that matter most, one at a time.
 * Every row restates a figure from the résumé (BRIGADO-Resume.pdf). Money is shown as a rough scale
 * in pesos with a rough US dollar figure (about PHP 58 to US$1), never exact amounts, except the
 * studio profit, which Keene cleared for exact use. `before` is optional; without it only `after` shows.
 */
export const ledger: {
  what: string;
  where: string;
  before?: string;
  side?: string;
  after: string;
  note: string;
  /** The note for phones, where one slide has to fit on the screen. */
  short: string;
}[] = [
  {
    what: "Started freelancing at 13 and grew it into a studio",
    where: "Klick n Code · my own studio, 2021 to 2026",
    side: "US · UK · Singapore",
    after: "30+ clients",
    note: "Clients in the **US, UK and Singapore** hired me *on my pitch and portfolio alone*. I found, pitched, negotiated and delivered __every job myself__. Many of them came back for more, and by the time I closed the studio in 2026 it had made **PHP 390K+ (about US$6.7K) in profit** from *about 60 hours of actual work*, fitted around classes and robotics competitions.",
    short: "Clients in the **US, UK and Singapore** hired me *on my pitch and portfolio alone*. The studio made **PHP 390K+ (about US$6.7K) in profit** from *about 60 hours of actual work*.",
  },
  {
    what: "Moved Ritual Matcha off spreadsheets and onto one database",
    where: "Ritual Matcha Co. · matcha supplier to 500+ cafés",
    before: "10+ sheets",
    after: "1 database",
    note: "Orders, stock and sales used to live in **more than ten Google Sheets** that *disagreed with each other*. Now __each record is entered once__, in a system that carries **9-figure peso sales (millions in US dollars)** and hundreds of transactions a day.",
    short: "Orders, stock and sales used to live in Google Sheets that *disagreed with each other*. Now __each record is entered once__, in a system that carries **9-figure peso sales (millions in US dollars)**.",
  },
  {
    what: "Built Ritual Matcha's operations platform, database and web app",
    where: "Ritual Matcha Co. · matcha supplier to 500+ cafés",
    side: "0 records lost · 0 new hires",
    after: "2 months",
    note: "It went from proposal to live in **two months** and has run the business __since September 2026__, built on Supabase Postgres and Cloudflare with *no new hires and no new software spend*. I __directed AI coding agents and reviewed their work closely__, managed one intern, and moved every record across **without losing any**.",
    short: "It went from proposal to live in **two months** and has run the business __since September 2026__, with *no new hires and no new software spend*.",
  },
  {
    what: "Built the financial model that got a joint venture approved",
    where: "GoRocky · men's health startup",
    side: "Approved to launch",
    after: "7-figure EBITDA",
    note: "I built an __end-to-end financial model__ projecting **7-figure monthly EBITDA in pesos**, or tens of thousands of US dollars a month, and leadership used it to *approve the launch*.",
    short: "I built an __end-to-end financial model__ projecting **7-figure monthly EBITDA in pesos** (tens of thousands of US dollars), and leadership used it to *approve the launch*.",
  },
  {
    what: "Took Ritual Matcha's purchase orders off paper",
    where: "Ritual Matcha Co. · as a sales operations intern",
    before: "1 week",
    after: "Same day",
    note: "About **20 internal purchase orders a week** used to take *up to a week* to turn around. After I __digitized the whole flow__, they clear the same day. I also rebuilt the receiving tool, which took logging a delivery **from 8 minutes to 1**.",
    short: "About **20 internal purchase orders a week** used to take *up to a week* to turn around. After I __digitized the whole flow__, they clear the same day.",
  },
  {
    what: "Automated a client's payroll report",
    where: "Amada Corporation · freelance data processing",
    before: "1 business day",
    after: "Under 20 min",
    note: "Payroll reporting and audit checks took **a full business day** every time, until I __automated both in Python__. The report now takes *under 20 minutes* and is still **fully compliant**.",
    short: "Payroll reporting and audit checks took **a full business day** every time, until I __automated both in Python__. The report is still **fully compliant**.",
  },
];

/** "How I work" on the home page: the habits behind the numbers, each with proof from the résumé. */
export const traits: { title: string; body: string }[] = [
  {
    title: "I learn fast",
    body: "I learned to pitch, negotiate and deliver by running my own studio for five years, with clients in three countries. At GoRocky I worked with the German founders and built them a financial model and an automation pipeline.",
  },
  {
    title: "I go looking for what's broken",
    body: "As an intern at Ritual Matcha, I noticed the dashboards took 2 minutes to load and would likely start timing out within a year. I brought that to the founders along with a proposal for one database, and they put me in charge of building it. It took about two months.",
  },
  {
    title: "I propose it, then build it end to end",
    body: "The Management Engineering Association's leadership camp took applications through Google Forms until I pitched a custom portal and led the team that built it. I also built Ateneo Celadon's first professional website, with an applicant portal and a project manager toolkit inside.",
  },
  {
    title: "I lead teams",
    body: "The biggest was a recruitment team of 44 people across 6 committees, and I've also led a 17-person department. I've been team leader in every case competition I've entered, and at Case Consilium we reached the international semifinals, in the top 4%.",
  },
];

/** "Work with me" on the home page, for client projects. Approved by Keene. */
export const workWithMe = {
  title: "Need a system built for your business?",
  body: "For five years I ran my own dev studio, working with 30+ clients in the US, UK and Singapore, many of them repeat. I found, pitched and delivered every job myself before I closed it in 2026. If your team runs on spreadsheets that no longer agree, tell me about it.",
  kinds: [
    "One database and web portal in place of a pile of spreadsheets",
    "Internal tools for orders, stock, bookings and applications",
    "Reports and messages that run on their own, in Apps Script or n8n",
  ],
};

/** Derived from the newest work role in src/data/experience.ts. */
export const now = {
  role: latestRole.role,
  company: latestRole.org,
  period: formatRange(latestRole),
  focus:
    "Moved the company off 10+ spreadsheets onto one central database and web portal in about 2 months, with zero data lost. It now handles hundreds of transactions a day.",
};

/**
 * Home case studies, in display order (first is the lead card).
 * `blurb` is the short home-page text (about 45 words, so the cards match); without one the card
 * uses the project's full description. `impact` is optional and must restate a fact already in the project data.
 */
export const caseStudies: { slug: string; blurb?: string; impact?: string; impactLabel?: string }[] = [
  { slug: "he-venue-explorer", impact: "152", impactLabel: "venue calendars in one search" },
  { slug: "leads-applicant-portal", impact: "142", impactLabel: "applicants, a new record" },
  { slug: "mahjong-leaderboard", impact: "1,000+", impactLabel: "games logged in 4 days" },
  { slug: "celadon-rose-sale-system", impact: "~850", impactLabel: "people ordered through it" },
  { slug: "splurge", impact: "57%", impactLabel: "of receipt lines read, up from 12.5%" },
];

/** Smaller builds listed under the case studies, by slug. */
export const alsoBuilt = ["setstamp", "budge", "tuft", "pop-portal", "kandama-market-entry-model", "celadon-website"];

/**
 * The three paths Keene is open to, each with proof from the résumé.
 * `work` holds project slugs from src/data/projects.ts.
 */
export const paths = [
  {
    id: "tech",
    title: "Business systems",
    kicker: "Databases, portals and internal tools",
    body: "I replace spreadsheets that disagree with one database, where each record only has to be entered once.",
    proof: [
      "Moved Ritual Matcha off 10+ spreadsheets onto one database, with zero data lost",
      "5 years of client builds for 30+ clients in the US, UK and Singapore",
    ],
    skillGroup: "Development",
    work: ["rmc-platform", "he-venue-explorer", "leads-applicant-portal", "celadon-website", "celadon-pm-toolkit", "mahjong-leaderboard", "ceda-console", "kolmi"],
  },
  {
    id: "consulting",
    title: "Operations",
    kicker: "Inventory, purchasing and sales operations",
    body: "I mapped the daily operations of a B2B matcha supplier serving 500+ cafés in the Philippines, then rebuilt them step by step.",
    proof: [
      "Cut purchase-order turnaround from a week to same-day",
      "Cut receiving a delivery from 8 minutes to 1",
    ],
    skillGroup: "Operations and logic",
    work: ["celadon-rose-sale-system", "kandama-market-entry-model", "for-you-delivery-model", "bakery-website", "tlb-kitchen-api", "ateneo-eats"],
  },
  {
    id: "fmcg",
    title: "Automation",
    kicker: "Reports, outreach and repeat work",
    body: "I take the reports and messages people send by hand and turn them into scripts and workflows that run on their own.",
    proof: [
      "Automated 1,000+ outreach messages a week with n8n at GoRocky",
      "Cut a payroll report from one business day to under 20 minutes",
    ],
    skillGroup: "Development",
    work: ["apps-script-automations", "pop-portal", "proof-of-purchase-api", "excel-summarizer", "google-sheet-credentials-maker"],
  },
] as const;

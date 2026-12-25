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
    what: "Led Ritual Matcha's move from spreadsheets to one database",
    where: "Ritual Matcha Co. · matcha supplier to 500+ cafés",
    side: "0 records lost · 0 new hires",
    after: "2 months",
    note: "It went from __my proposal__ to live in **two months** and has run the business since September 2026, with *no new hires and no new software spend*. I mapped every process first, managed one intern, and moved every record across **without losing any**. It now carries **9-figure peso sales (millions in US dollars)**.",
    short: "It went from __my proposal__ to live in **two months**, with *no new hires and no new software spend*. It now carries **9-figure peso sales (millions in US dollars)**.",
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

/** "How I work" on the About page: the habits behind the numbers, each with proof from the résumé. RichText markup. */
export const traits: { title: string; body: string }[] = [
  {
    title: "I go looking for what's broken",
    body: "As an intern at Ritual Matcha, I noticed the dashboards took **2 minutes to load** and would likely start timing out within a year. *Nobody had assigned me that problem.* I brought it to the founders with a proposal, and __they put me in charge__.",
  },
  {
    title: "I propose it, then see it through",
    body: "The LEADS camp took applications through Google Forms until I __pitched a custom portal__ and led the team behind it. It drew **142 applicants, a record**. I did the same for the Rose Sale's online shop.",
  },
  {
    title: "I bring people with me",
    body: "I directed **44 people across 6 committees** for Recruitment Week and led a **17-person department**. I've also been __team leader in every case competition__ I've entered.",
  },
  {
    title: "I learn fast",
    body: "I learned to pitch, negotiate and deliver by __running my own studio for five years__, with clients in **three countries**. At GoRocky I worked *directly with the German founders*.",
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

/**
 * The three roles Keene is aiming for, each with proof from the résumé.
 * `work` holds project slugs from src/data/projects.ts.
 */
export const paths = [
  {
    id: "consulting",
    title: "Systems consulting",
    kicker: "Spotting what holds a team back, and leading the change",
    body: "I learn how a team works, propose what should replace the spreadsheets and forms, and stay until people are using it.",
    proof: [
      "Proposed and led Ritual Matcha's move off 10+ spreadsheets, with zero records lost",
      "Pitched and led the portal behind a record 142 applicants for the LEADS camp",
      "Won and served 30+ clients in the US, UK and Singapore on my own",
    ],
    work: ["rmc-platform", "leads-applicant-portal", "celadon-rose-sale-system", "celadon-website", "celadon-pm-toolkit"],
  },
  {
    id: "operations",
    title: "Systems operations",
    kicker: "Inventory, purchasing, reports and repeat work",
    body: "I find the steps that eat a team's week, then shorten them or make them run on their own.",
    proof: [
      "Cut purchase-order turnaround from a week to same-day",
      "Cut receiving a delivery from 8 minutes to 1",
      "Automated 1,000+ outreach messages a week at GoRocky",
    ],
    work: ["apps-script-automations", "pop-portal", "proof-of-purchase-api", "excel-summarizer", "tlb-kitchen-api"],
  },
  {
    id: "analysis",
    title: "Business analysis",
    kicker: "Process mapping, financial models and research",
    body: "I turn a messy question into numbers a team can decide with, and I say what I would do about it.",
    proof: [
      "Built the financial model GoRocky's leadership used to approve a joint venture",
      "Top 5 of 200+ teams at BPI DataWave, with a desk that sorts data and AI requests",
      "Top 4% of 5,861+ entrants at Case Consilium, an international case competition",
    ],
    work: ["kandama-market-entry-model", "for-you-delivery-model", "ceda-console", "he-venue-explorer"],
  },
] as const;

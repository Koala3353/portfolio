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
}[] = [
  {
    what: "Started freelancing at 13 and grew it into a studio",
    where: "Klick n Code · my own studio, 2021 to 2026",
    side: "US · UK · Singapore",
    after: "30+ clients",
    note: "Clients in the **US, UK and Singapore** hired me *without knowing my age*. I found, pitched, negotiated and delivered __every job myself__, many of them came back, and the studio made **PHP 390K+ (about US$6.7K) in profit** before I closed it in 2026.",
  },
  {
    what: "Moved Ritual Matcha off spreadsheets and onto one database",
    where: "Ritual Matcha Co. · matcha supplier to 500+ cafés",
    before: "10+ sheets",
    after: "1 database",
    note: "Orders, stock and sales used to live in **more than ten Google Sheets** that *disagreed with each other*. Now __each record is entered once__, and the system carries **9-figure peso sales (millions in US dollars)** and hundreds of transactions a day.",
  },
  {
    what: "Built Ritual Matcha's operations platform, database and web app",
    where: "Ritual Matcha Co. · matcha supplier to 500+ cafés",
    side: "0 records lost · 0 new hires",
    after: "2 months",
    note: "From proposal to live in **two months**, with *no new hires and no new software spend*. I __directed AI coding agents under review__, managed one intern, and moved every record across **without losing one**.",
  },
  {
    what: "Built the financial model that got a joint venture approved",
    where: "GoRocky · men's health startup",
    side: "Approved to launch",
    after: "7-figure EBITDA",
    note: "An __end-to-end financial model__ projecting **7-figure monthly EBITDA in pesos** (tens of thousands of US dollars a month). Leadership used it to *approve the launch*.",
  },
  {
    what: "Ran recruitment for a university student organization",
    where: "Ateneo Celadon · student org at Ateneo de Manila University",
    side: "+24% on last year",
    after: "832 members",
    note: "I __directed a 44-person team__ across 6 committees. We beat last year by **24%** and brought in **5-figure peso revenue on about a tenth of that in costs**, *even with record typhoon class suspensions*.",
  },
  {
    what: "Built an applicant portal for a student leadership camp",
    where: "Management Engineering Association · Ateneo de Manila University",
    before: "~85",
    after: "142 applicants",
    note: "I proposed the association's __first custom applicant portal__ and led the build. Applications hit *a record*, **up 67%** on the year before.",
  },
];

/** "How I work" on the home page: the habits behind the numbers, each with proof from the résumé. */
export const traits: { title: string; body: string }[] = [
  {
    title: "I started young and learn fast",
    body: "At 13 I was selling to clients abroad who never knew my age, handling every pitch, negotiation and delivery myself. Later I worked directly with GoRocky's German founders.",
  },
  {
    title: "I go looking for what's broken",
    body: "As an intern at Ritual Matcha I noticed the dashboards took 2 minutes to load and would start timing out within a year. I flagged it, proposed one database, and now lead the move.",
  },
  {
    title: "I propose it, then build it end to end",
    body: "The Management Engineering Association's first custom applicant portal, and Ateneo Celadon's first website, applicant portal and project manager toolkit. I pitched each one and shipped it.",
  },
  {
    title: "I lead teams",
    body: "A 44-person, 6-committee recruitment team, a 17-person department, and team leader in all four case competitions I've entered, including a top-4% international semifinal at Case Consilium.",
  },
];

/** "Work with me" on the home page, for client projects. Approved by Keene. */
export const workWithMe = {
  title: "Need a system built for your business?",
  body: "I started freelancing at 13, working for clients in the US, UK and Singapore who never knew my age. I learned to pitch, negotiate and deliver on my own, and grew it to 30+ clients, many of them repeat, before closing the studio in 2026. If your team runs on spreadsheets that no longer agree, tell me about it.",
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
  {
    slug: "setstamp",
    blurb:
      "A free lifting log that works with no signal. Sets save to the phone first and sync when you are back online. Weight and reps are prefilled from last time, and logging a set starts the rest timer. Built with React, Vite and Convex.",
    impact: "1,383",
    impactLabel: "exercises, searchable with no signal",
  },
  {
    slug: "budge",
    blurb:
      "Weekly budgeting web app I use myself. Type an amount, tap a category and save, and it tracks income and spending week by week. It works offline and merges changes when you are back online. No sign-up beyond an account key, and no subscription.",
    impact: "6",
    impactLabel: "colour themes, and it works offline",
  },
  {
    slug: "splurge",
    blurb:
      "Bill-splitting web app for group dinners where one person pays and everyone settles up later. Scan the receipt, assign each line to whoever had it, and send reminders from the share sheet. Shares are worked out in whole cents, so the parts always add up.",
    impact: "57%",
    impactLabel: "of receipt lines read by the scanner, up from 12.5%",
  },
  {
    slug: "tuft",
    blurb:
      "A small menu bar app for macOS, written in Swift, that puts weather, scene wallpapers and a pet on your desktop. Snow piles up on your windows and the Dock. Pets can be picked up and thrown, and one can close social media tabs while you focus.",
    impact: "8",
    impactLabel: "pets, and six kinds of weather from snow to fireflies",
  },
];

/** Smaller builds listed under the case studies, by slug. */
export const alsoBuilt = ["celadon-website", "leads-applicant-portal", "celadon-rose-sale-system", "kandama-market-entry-model", "ripe-fx"];

/**
 * The three paths Keene is open to, each with proof from the résumé.
 * `work` holds project slugs from src/data/projects.ts.
 */
export const paths = [
  {
    id: "tech",
    title: "Business systems",
    kicker: "Databases, portals and internal tools",
    body: "One trusted source of records in place of spreadsheets that disagree, built so each record is entered once.",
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
    body: "The daily operations of a B2B matcha supplier serving 500+ cafés in the Philippines, mapped first and then rebuilt.",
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
    body: "Manual reports and messages turned into scripts and workflows that run on their own.",
    proof: [
      "Automated 1,000+ outreach messages a week with n8n at GoRocky",
      "Cut a payroll report from one business day to under 20 minutes",
    ],
    skillGroup: "Development",
    work: ["apps-script-automations", "pop-portal", "proof-of-purchase-api", "excel-summarizer", "google-sheet-credentials-maker"],
  },
] as const;

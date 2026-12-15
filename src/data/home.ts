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
 * The hero ledger: processes Keene changed, with the before and after.
 * Every row restates a figure from the résumé or LinkedIn. Do not add one that isn't there.
 */
export const ledger = [
  { what: "Purchase-order turnaround", where: "Ritual Matcha Co.", before: "1 week", after: "same day" },
  { what: "Receiving a delivery", where: "Ritual Matcha Co.", before: "8 min", after: "1 min" },
  { what: "Where the company's records live", where: "Ritual Matcha Co.", before: "10+ sheets", after: "1 database" },
  { what: "Payroll data reporting", where: "Amada Corporation", before: "1 day", after: "< 20 min" },
  { what: "Finding a free room", where: "Ateneo de Manila University", before: "152 calendars", after: "1 search" },
  { what: "Leadership camp applicants", where: "Ateneo student organization", before: "~85", after: "142, a record" },
] as const;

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
    work: ["rmc-platform", "he-venue-explorer", "leads-applicant-portal"],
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
    work: ["celadon-rose-sale-system", "kandama-market-entry-model"],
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
    work: ["apps-script-automations", "excel-summarizer"],
  },
] as const;

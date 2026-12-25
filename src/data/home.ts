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
 * "I don't wait to be asked" on the home page: places Keene improved, one at a time (ChangeStory).
 * `before` is how it worked when Keene arrived, `after` is what replaced it. Facts come from the résumé
 * (BRIGADO-Resume.pdf), src/data/experience.ts and Keene (Dec 2026). RichText markup in the notes.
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
    what: "I warned the founders before their sheets broke",
    where: "Ritual Matcha · matcha supplier to 500+ cafés",
    before: "10+ spreadsheets",
    after: "One database",
    note: "The dashboards took **2 minutes to load** and were on track to time out within a year. I was an intern, and *nobody had asked me to look into it*. I __proposed a replacement__, the founders put me in charge, and two months later the company ran on it, with **zero records lost**.",
    short: "The dashboards were on track to time out within a year. As an intern, I __proposed a replacement__, the founders *put me in charge*, and we moved with **zero records lost**.",
  },
  {
    what: "I pitched a portal, then led the team that built it",
    where: "LEADS · a 3-day student leadership camp",
    before: "Google Forms",
    after: "Custom portal",
    note: "Sign-ups had always been a plain form. I __proposed a proper portal__ that takes people from application to room booking, and *led the 5-person team* behind it. The camp drew **142 applicants**, a record and **67% more** than the year before.",
    short: "I __proposed a proper portal__ and *led the 5-person team* behind it. The camp drew **142 applicants**, a record and **67% more** than the year before.",
  },
  {
    what: "I turned an order form into a real shop",
    where: "Celadon Rose Sale · a student organization's yearly flower sale",
    before: "Google Form",
    after: "Online shop",
    note: "I __pitched a store of its own__ for the sale and built it so every order still landed *in the sheet the team already used*. **About 850 people** used it, and a delivery portal for the runners helped deliveries **go up 35%**.",
    short: "I __pitched a store of its own__ and built it so every order still landed *in the sheet the team already used*. **About 850 people** used it.",
  },
  {
    what: "I gave the event team one place to work from",
    where: "TEDxAteneodeManilaU · an independently organized TEDx event",
    before: "Scattered files",
    after: "One team app",
    note: "Student events here usually run on *shared sheets and folders*. I built __a dashboard app for the whole team__, with tasks, requests and contacts together. It's the **first one** our association has had, and I'm now leading **3 people** on the event's website.",
    short: "Student events here usually run on *shared sheets and folders*. I built __one app for the whole team__, the **first** our association has had.",
  },
  {
    what: "I built what the organization was missing",
    where: "Ateneo Celadon · student organization of 800+ members",
    before: "No real website",
    after: "Site and tools",
    note: "Leading a **17-person department**, I built Celadon's __first professional website__, with an applicant portal and a toolkit for project managers. I also made the **first link shortener** by *any student organization at Ateneo*.",
    short: "I built Celadon's __first professional website__, with an applicant portal and a project manager toolkit, plus the **first link shortener** by *any Ateneo student organization*.",
  },
  {
    what: "I took the manual messaging off the team",
    where: "GoRocky · men's health startup with German founders",
    before: "Sent by hand",
    after: "1,000+ a week",
    note: "I __automated the outreach__, so **1,000+ messages a week** go out *without anyone sending them*. I also built the financial model that leadership used to **approve a joint venture**.",
    short: "I __automated the outreach__, so messages go out *without anyone sending them*. I also built the financial model behind an **approved joint venture**.",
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

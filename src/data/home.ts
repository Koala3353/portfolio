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
    note: "Sign-ups had always been a plain form. I __proposed a portal__ that takes people from application to room booking, and *led the 5-person team* behind it. The camp drew **142 applicants**, a record and **67% more** than the year before.",
    short: "I __proposed a portal__ and *led the 5-person team* behind it. The camp drew **142 applicants**, a record and **67% more** than the year before.",
  },
  {
    what: "I turned an order form into an online shop",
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
    what: "I built Celadon its first professional website",
    where: "Ateneo Celadon · student organization of 800+ members",
    before: "No professional site",
    after: "Site and tools",
    note: "Leading a **17-person department**, I built __the site, an applicant portal and a toolkit__ for project managers. I also made the **first link shortener** by *any student organization at Ateneo*.",
    short: "I led a **17-person department** and built __the site, an applicant portal and a project manager toolkit__, plus the **first link shortener** by *any Ateneo student organization*.",
  },
  {
    what: "I automated the outreach messages",
    where: "GoRocky · men's health startup with German founders",
    before: "Sent by hand",
    after: "1,000+ a week",
    note: "I __built a pipeline over SMS and chat__, so **1,000+ messages a week** go out *without anyone sending them*. I also built the financial model that leadership used to **approve a joint venture**.",
    short: "I __built a pipeline over SMS and chat__, so messages go out *without anyone sending them*. I also built the financial model behind an **approved joint venture**.",
  },
];

/** "How I work" on the About page: the habits behind the numbers, each with proof from the résumé. RichText markup. */
export const traits: { title: string; body: string }[] = [
  {
    title: "I look for what's broken",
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
  title: "I also build systems for clients",
  body: "For five years I ran my own dev studio, working with 30+ clients in the US, UK and Singapore, many of them repeat. I found, pitched and delivered every job myself. I closed the studio in 2026, but I still take on contract projects. If your team runs on spreadsheets that no longer agree, tell me about it.",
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
  { slug: "splurge" },
];

/**
 * The three roles Keene is aiming for, each with proof from the résumé.
 * `work` holds project slugs from src/data/projects.ts.
 */
export const paths = [
  {
    id: "consulting",
    title: "Systems consulting",
    kicker: "Finding what slows a team down and fixing it",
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
    body: "I find the steps that take up a team's week, then shorten or automate them.",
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
    body: "I work out the numbers behind a decision, then say what I'd do about it.",
    proof: [
      "Built the financial model GoRocky's leadership used to approve a joint venture",
      "Top 5 of 200+ teams at BPI DataWave, with a desk that sorts data and AI requests",
      "Top 4% of 5,861+ entrants at Case Consilium, an international case competition",
    ],
    work: ["kandama-market-entry-model", "for-you-delivery-model", "ceda-console", "he-venue-explorer"],
  },
] as const;

/**
 * What an employer, recruiter, student or stranger wants to know first, answered right under the hero. The short
 * answer always shows; `more` opens on click. Facts restate src/data/experience.ts, services.ts and initiative.ts.
 * RichText markup in `more`.
 */
export const answers: { ask: string; answer: string; more: string; see: string; href: string }[] = [
  {
    ask: "Do you take initiative?",
    answer: "I propose the fix before anyone asks",
    more: "I was an intern at Ritual Matcha when I told the founders __their spreadsheets were about to give out__. They *put me in charge* of the replacement. The sign-up portal for a student leadership camp and the online shop for a student flower sale also **started as my proposals**.",
    see: "Six places I did this",
    href: "#moves-title",
  },
  {
    ask: "Can you solve problems?",
    answer: "8-minute deliveries now take 1",
    more: "Checking in a delivery at Ritual Matcha used to take **8 minutes**. Purchase orders went from **a week to the same day**, and a payroll report at Amada from **a full day to under 20 minutes**. I __learn how the work is done first__, *then change it*.",
    see: "Problems and what I built",
    href: "#work-title",
  },
  {
    ask: "Can you handle a lot at once?",
    answer: "3.61 out of 4.00, through all of it",
    more: "In March 2026 I had **two internships, my own business, a national semifinal and three student projects** in the same month. I'm still a __3x Dean's Lister__ in *Management Engineering, an honors program*.",
    see: "Everything on one timeline",
    href: "#once-title",
  },
  {
    ask: "Can you lead people?",
    answer: "I directed 44 people in 6 committees",
    more: "That was a student organization's recruitment week, which brought in **832 members, up 24%**. I've also led a **17-person department**, and I've been __team leader in every case competition__ *I've entered*.",
    see: "The teams on stage",
    href: "#stage-title",
  },
  {
    ask: "What are you looking for?",
    answer: "Consulting, operations or analysis roles",
    more: "Systems consulting, systems operations or business analysis, **remote and part-time, up to 20 hours a week** while I study. I graduate in 2029 and can go *full-time* then.",
    see: "The roles, with proof for each",
    href: "#paths-title",
  },
];

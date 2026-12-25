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
    note: "The dashboards took **2 minutes to load** and were on track to time out within a year. I was an intern and *nobody had asked me to look into it*, but I __took a plan to the founders__ anyway. They put me in charge of it. About two months later the company was running on the new system, with **zero records lost**.",
    short: "The dashboards were on track to time out within a year. As an intern, I __proposed a replacement__, the founders *put me in charge*, and we moved with **zero records lost**.",
  },
  {
    what: "The portal I pitched became the camp's sign-up system",
    where: "LEADS · a 3-day student leadership camp",
    before: "Google Forms",
    after: "Custom portal",
    note: "People signed up on a plain form, and everything after that happened somewhere else. I __pitched one portal__ to carry them from application to room booking, then *led the 5 of us who built it*. The camp got **142 applicants**, its most ever and **67% more** than the year before.",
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
    what: "The event team now works from one app",
    where: "TEDxAteneodeManilaU · an independently organized TEDx event",
    before: "Scattered files",
    after: "One team app",
    note: "Student events here usually run on *shared sheets and folders*. I built __a dashboard app for the whole team__ instead, with tasks, requests and contacts together. It's the **first one** our association has had, and I'm now leading **3 people** on the event's website.",
    short: "Student events here usually run on *shared sheets and folders*. I built __one app for the whole team__, the **first** our association has had.",
  },
  {
    what: "I built Celadon its first professional website",
    where: "Ateneo Celadon · student organization of 800+ members",
    before: "No professional site",
    after: "Site and tools",
    note: "I help run a **17-person department** there, and the organization had no proper site. I built __one with an applicant portal__ and a toolkit for project managers. I also made a link shortener, the **first** by *any student organization at Ateneo*.",
    short: "I led a **17-person department** and built __the site, an applicant portal and a project manager toolkit__, plus the **first link shortener** by *any Ateneo student organization*.",
  },
  {
    what: "I automated the outreach messages",
    where: "GoRocky · men's health startup with German founders",
    before: "Sent by hand",
    after: "1,000+ a week",
    note: "These used to be sent by hand. The __pipeline I built over SMS and chat__ now does **1,000+ a week** *on its own*. In the same internship I put together the financial model that leadership used to **approve a joint venture**.",
    short: "I __built a pipeline over SMS and chat__, so messages go out *without anyone sending them*. I also built the financial model behind an **approved joint venture**.",
  },
];

/** "How I work" on the About page: the habits behind the numbers, each with proof from the résumé. RichText markup. */
export const traits: { title: string; body: string }[] = [
  {
    title: "I notice what's slow",
    body: "The dashboards at Ritual Matcha took **2 minutes to load**, which wasn't an intern's problem to solve. *I looked into it anyway*, saw they'd likely start timing out within a year, and __went to the founders with a plan__.",
  },
  {
    title: "If I pitch it, I build it",
    body: "The Rose Sale took orders on a Google Form until I __pitched an online shop__ and built it, and **about 850 people** used it. The LEADS camp's applicant portal went the same way, *with a team of 5*.",
  },
  {
    title: "I'm usually leading the team",
    body: "The biggest was Recruitment Week, with **44 people in 6 committees**. Case competition teams are much smaller, and __I've led every one__ I've been on.",
  },
  {
    title: "I pick things up quickly",
    body: "I learned to pitch and negotiate by __running my own studio__, with clients in **three countries**, *starting at 13*. At GoRocky I went from a financial model to an automation pipeline in one internship.",
  },
];

/** "Work with me" on the home page, for client projects. Approved by Keene. */
export const workWithMe = {
  title: "I also build systems for clients",
  body: "I ran my own dev studio for five years and worked with 30+ clients in the US, UK and Singapore, many of whom came back. The studio closed in 2026, but I still take on contract projects. If your team's spreadsheets don't agree with each other anymore, tell me about it.",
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
  { slug: "pop-portal" },
  { slug: "mahjong-leaderboard", impact: "1,000+", impactLabel: "games logged in 4 days" },
  { slug: "kandama-market-entry-model" },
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
    body: "A team has outgrown its spreadsheets and forms. I work out what should replace them and stay until people are using it.",
    proof: [
      "Proposed and led Ritual Matcha's move off 10+ spreadsheets, with zero records lost",
      "Pitched and led the portal behind a record 142 applicants for the LEADS camp",
      "Found and served 30+ clients in the US, UK and Singapore on my own",
    ],
    contests: [
      { place: "Top 24", name: "L'Oréal Brandstorm", note: "of 5,000+ teams in the Philippine round of a global competition" },
      { place: "Top 4%", name: "Case Consilium", note: "of 5,861+ entrants in an international strategy case" },
      { place: "Top 25", name: "Nestlé ACTS", note: "nationwide, on sustainability" },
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
    contests: [
      { place: "Top 5", name: "BPI DataWave", note: "of 200+ teams, with a desk that sorts incoming data and AI requests" },
      { place: "2 wins", name: "Ship or Be Shipped", note: "in a 24-hour hackathon, alone against teams of 4" },
    ],
    work: ["apps-script-automations", "pop-portal", "proof-of-purchase-api", "excel-summarizer", "tlb-kitchen-api"],
  },
  {
    id: "analysis",
    title: "Business analysis",
    kicker: "Process mapping, financial models and research",
    body: "Someone has a decision to make. I work out the numbers, then say what I'd do.",
    proof: [
      "Built the financial model GoRocky's leadership used to approve a joint venture",
      "Tracked GoRocky's numbers across marketing, product and operations, in dashboards its leadership used",
      "Ran 10,000 simulations to size what failed deliveries cost Philippine sellers",
    ],
    contests: [
      { place: "Top 24", name: "L'Oréal Brandstorm", note: "of 5,000+ teams in the Philippine round of a global competition" },
      { place: "Top 5", name: "BPI DataWave", note: "of 200+ teams, run by one of the Philippines' largest banks" },
      { place: "2nd", name: "FUSION", note: "overall, with the strategy and research behind a marketing plan" },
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
    more: "At Ritual Matcha I was only the intern when I told the founders __their spreadsheets were about to give out__, and that's how I ended up *in charge of replacing them*. A student leadership camp's sign-up portal and a flower sale's online shop **were my idea too**.",
    see: "Six places I did this",
    href: "#moves-title",
  },
  {
    ask: "Can you solve problems?",
    answer: "I find what's slow and fix it",
    more: "I like to __see how the work gets done__ before I touch it. At Ritual Matcha, a purchase order used to take a week and now goes out **the same day**. At Amada, a payroll report that ate up *a whole working day* is done in **under 20 minutes**.",
    see: "Problems and what I built",
    href: "#work-title",
  },
  {
    ask: "Can you handle a lot at once?",
    answer: "Two internships, a business and school at once",
    more: "In March 2026 I had **two internships, my own business, a national semifinal and three student projects** in the same month. My grade average is __3.61 out of 4.00__, and I'm a 3x Dean's Lister in *Management Engineering, an honors program*.",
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

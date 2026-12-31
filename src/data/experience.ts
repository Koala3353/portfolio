export type ExperienceCategory = "work" | "leadership";

export type ExperienceEntry = {
  org: string;
  role: string;
  category: ExperienceCategory;
  /** Employment type, e.g. Consulting, Internship. */
  type?: string;
  /** YYYY-MM */
  start: string;
  /** Listed first within its year, ahead of newer side roles. */
  lead?: boolean;
  /** YYYY-MM, or null for ongoing */
  end: string | null;
  location?: string;
  /** One or two sentences on what the organization is, for readers who don't know it. */
  about?: string;
  bullets: string[];
  tags?: string[];
  link?: string;
};

const entries: ExperienceEntry[] = [
  {
    role: "Digital Systems Architect", org: "adeli Academy", category: "work", type: "Part-time",
    start: "2026-12", end: null,
    about: "adeli Academy is a boutique consultancy that helps Filipino students and their families apply to universities in Canada and abroad. Its three co-founders bring a record of 5,000+ students admitted and US$5M+ in scholarships.",
    bullets: [
      "Reframed adeli's website around what students and parents want to know, applying user-centered design to see every page from both points of view",
      "Defined one goal for each page by asking what a student should leave knowing, so 17 pages guide families through where to apply, what it costs, when to start and whether studying abroad pays off",
      "Consolidated 539 programs at 31 universities into one searchable list and mapped out comparisons of 53 universities, living costs, co-op pay and graduate salaries, giving families the facts to weigh their options",
      "Aligned three co-founders on audience, goals and proof before any design began, after auditing the original site from a family's perspective",
      "Orchestrated the enquiry process from a family's first message onward, connecting forms, automatic emails, an inbox and a visitor dashboard",
      "Drive how families discover adeli across Google and AI search",
    ],
    tags: ["User-centered design", "Information architecture", "Systems design", "Data", "SEO"],
  },
  {
    role: "Mobile Application Developer", org: "Ateneo E-Jeep Tracker", category: "work",
    start: "2026-12", end: null,
    about: "A student-built app that 300+ riders use every school day to see live positions and arrival times for Ateneo de Manila University's campus shuttles, so they can decide whether to wait at a stop or walk.",
    bullets: [
      "Building the native iOS app, with home-screen widgets and live lock-screen arrival updates for watched stops",
      "Works alongside the web app's live campus map, stop arrival times and a public MCP endpoint that lets AI assistants query routes and arrival times",
    ],
    tags: ["iOS", "Mobile development"],
  },
  {
    role: "Business Systems Consultant", org: "Ritual Matcha Co.", category: "work", type: "Consulting", lead: true,
    start: "2026-07", end: null,
    about: "Ritual Matcha is a B2B matcha supplier serving 500+ cafés in the Philippines. As the business grew, its 10+ spreadsheets were slowing down, on track to time out within a year, and the numbers often disagreed from sheet to sheet.",
    bullets: [
      "Told the co-founders the sheets wouldn't last and proposed one central database with a web portal. They approved it, put me in charge and gave me an intern to lead",
      "Designed it so each record is entered once and shows up everywhere. The numbers stopped conflicting, and the founders decide on restocking from one source",
      "Built it to handle 9-figure (PHP) Shopify sales and hundreds of daily transactions without slowing down",
      "Replaced ID-only logins, where anyone could open any portal, with Google sign-in and role-based access",
      "Mapped every data flow before building, then checked every migrated record against the old sheets, with zero data lost",
      "Delivered it in about 2 months with no new hires or software spend. AI agents wrote code under my strict review, and it's all documented for whoever picks it up next",
    ],
    tags: ["SQL (Postgres)", "Supabase", "Cloudflare", "Shopify", "Role-based access"],
  },
  {
    role: "Sales Operations Intern", org: "Ritual Matcha Co.", category: "work", type: "Internship",
    start: "2026-03", end: "2026-07",
    about: "When I joined, Ritual Matcha's Google Sheets and Apps Script tools were broken: scripts loaded slowly, felt clunky and couldn't be trusted, so the founders couldn't rely on the numbers.",
    bullets: [
      "Rebuilt the tools running daily operations and merged 8+ scattered sheets into one working portal, which saves a co-founder ~100 hours a year of manual reporting",
      "Got 5 tools working again (receiving, inventory, purchasing, dispensing and dashboards) with zero downtime. Staff found them 2x faster and easier to use, and receiving dropped from 8 minutes to 1",
      "Replaced an inventory ledger whose formulas gave wrong stock counts, so 40+ SKUs across 3 locations are now tracked accurately",
      "Moved internal purchase orders (~20 a week) online, and they went from taking a week to the same day",
    ],
    tags: ["Google Apps Script", "JavaScript", "Shopify", "Operations", "Automation"],
  },
  {
    role: "Growth Analyst Intern", org: "GoRocky", category: "work", type: "Internship",
    start: "2026-01", end: "2026-04", location: "Remote",
    about: "GoRocky is a men's health startup run by German founders. I worked with them directly and remotely.",
    bullets: [
      "Built the full financial model for a joint venture, projecting seven-figure (PHP) monthly EBITDA. Leadership used it to approve the launch",
      "Built an n8n CRM pipeline that sends 1,000+ messages a week over SMS and Viber, a messaging app widely used in the Philippines, so nobody has to send them by hand",
      "Tracked funnel numbers across marketing, product and operations, and built dashboards leadership used for reporting",
    ],
    tags: ["Financial Modeling", "n8n", "Dashboards"],
  },
  {
    role: "Data Processing Consultant", org: "Amada Corporation", category: "work", type: "Freelance",
    start: "2025-06", end: "2025-07",
    bullets: ["Automated payroll reports and audit checks that used to take a full business day. They take under 20 minutes now, with full compliance"],
    tags: ["Python", "Business Process Automation"],
  },
  {
    role: "Admin, Facilities Management", org: "Primer Group of Companies", category: "work", type: "Internship",
    start: "2025-05", end: "2025-06",
    bullets: [
      "Studied how the generator and cooler rooms were run",
      "Automated the monthly and annual reports with Google Apps Script, which cut the time they took by 60%",
    ],
    tags: ["Google Apps Script", "Process Automation"],
  },
  {
    role: "Data Processing Consultant", org: "Horsepower Contractors", category: "work", type: "Freelance",
    start: "2025-04", end: "2025-05",
    bullets: [
      "Wrote the code that reads Excel files for payroll and project accounting",
      "Automated how job order expenses get combined, with a 99.5% success rate",
    ],
    tags: ["Python", "Business Process Automation"],
  },
  {
    role: "Web Solutions Engineer", org: "TLB Kitchen", category: "work", type: "Contract",
    start: "2024-06", end: "2025-08",
    bullets: [
      "Built the online storefront for The Little Baker Kitchen, a custom cake and pastry shop",
      "Added a promo blog, and repeat traffic went up 35%",
      "Added a contact form for catering, and inquiries went up 25%",
    ],
    tags: ["Web Development", "MongoDB", "JavaScript"],
  },
  {
    role: "Software Developer", org: "BetDEX Labs Inc.", category: "work", type: "Contract",
    start: "2022-06", end: "2022-07",
    bullets: [
      "Built BetDUX Bot, a Discord bot for the company's community",
      "Cut the time spent compiling data by hand by 70%",
    ],
    tags: ["Java", "APIs", "Databases"],
  },
  {
    role: "Owner and Founder", org: "Klick n Code", category: "work",
    start: "2021-03", end: "2026-04",
    bullets: [
      "Started at 13 and grew it to 30+ clients across the US, UK and Singapore, many of them repeat, on pitch and portfolio alone. It earned six-figure (PHP) profit from about 60 hours of actual work, around classes and robotics competitions",
      "Built Discord bots and websites that reached 10K+ users, including a system for a company serving 700+ clients. A framework I reused cut build time by 40%, so most projects were done within a week",
      "Built data summary tools for several companies, so they no longer had to summarize their data by hand",
      "Handled every client myself, from scoping to delivery",
    ],
    tags: ["Java", "JavaScript", "Full-Stack Development"],
  },
  {
    org: "TEDxAteneodeManilaU", role: "Web Development Core Head", category: "leadership",
    start: "2026-11", end: null,
    about: "TEDxAteneodeManilaU is the independently organized TEDx event at Ateneo de Manila University.",
    bullets: [
      "Built the Management Engineering Association's first dashboard app for an organizing team, with tasks, requests, member info and contacts in one place",
      "Leading a 3-person team building the event's public registration and event details website",
    ],
    tags: ["Web Development", "Team Leadership"],
  },
  {
    org: "Ateneo Management Engineering Association", role: "Recruitment and Secretariat Core Head, LEADS 2026-27", category: "leadership",
    start: "2026-09", end: null,
    about: "The Management Engineering Association (MEA) is the student organization of Ateneo's Management Engineering program. LEADS is its 3-day offsite leadership camp.",
    bullets: [
      "Proposed MEA's first custom applicant portal to replace Google Forms, then led the 5-person team that built it. LEADS drew a record 142 applicants, up from about 85 the year before (the old record was 110)",
    ],
    tags: ["Google Apps Script", "Team Leadership", "Recruitment"],
  },
  {
    org: "Ateneo Management Engineering Association", role: "Stage Management, ACSC 2026", category: "leadership",
    start: "2026-09", end: null,
    bullets: [],
  },
  {
    org: "Ateneo Management Engineering Association", role: "Recruitment and Secretariat Committee, Recruitment Week and General Assembly", category: "leadership",
    start: "2026-06", end: "2026-10",
    bullets: ["Ran registration, member records and documentation for the association's recruitment week, with 800+ prospective members"],
    tags: ["Recruitment", "Documentation"],
  },
  {
    org: "Ateneo Celadon", role: "Recruitment and Strategy Head, Jade Business Summit", category: "leadership",
    start: "2026-07", end: null,
    bullets: ["Led a team of 6 on recruitment and strategy for a one-day business summit for 80+ high-school and college students, with registration and participant tracking built in Google Workspace"],
    tags: ["Recruitment Strategy", "Google Apps Script", "Team Collaboration"],
  },
  {
    org: "Ateneo Celadon", role: "Associate Vice President, Organization Strategies and Research", category: "leadership",
    start: "2026-06", end: null,
    about: "Ateneo Celadon is the Chinese-Filipino student organization of Ateneo de Manila University.",
    bullets: [
      "Led a 17-person research and evaluation department running 3+ training workshops, such as data analysis, AI and logistics, for 100+ members",
      "Built Celadon's first professional website, including an applicant portal and a project manager toolkit",
    ],
    tags: ["Team Leadership", "Data Analytics", "Web Development"],
  },
  {
    org: "Ateneo Celadon", role: "Project Manager, Celadon Recruitment Week '26", category: "leadership",
    start: "2026-06", end: "2026-09",
    bullets: [
      "Directed 44 people in 6 committees. We recruited 832 members, 24% more than the year before, and the project returned ~10x its costs",
    ],
    tags: ["Project Management", "Marketing", "Recruitment Strategy", "Team Leadership"],
  },
  {
    org: "Ateneo Celadon", role: "Junior Analyst, Organization Strategies and Research", category: "leadership",
    start: "2025-09", end: "2026-06",
    bullets: [
      "Led research on how Celadon's members and the organization were doing",
      "Audited how two key projects were run and what social impact they had",
      "Wrote reports from survey numbers and member feedback, with recommendations for the next teams, and handed the findings to the next Executive Board",
    ],
    tags: ["Data Analytics", "Research"],
  },
  {
    org: "Ateneo Celadon", role: "Recruitment and Secretariat Committee and Research Analyst, Celaball '26", category: "leadership",
    start: "2025-09", end: "2026-06",
    bullets: [
      "Ran event logistics and built a table reservation system in Google Workspace, so seating for 70+ guests was managed in one place",
      "Wrote and handled the event forms, including registration and parental consent",
    ],
    tags: ["Data Analytics", "Google Apps Script"],
  },
  {
    org: "Ateneo Celadon", role: "Operations Committee and Research Analyst, Rose Sale '26", category: "leadership",
    start: "2025-09", end: "2026-03",
    bullets: [
      "Built an online store that writes orders straight into Google Sheets, replacing the old Google Forms, and about 850 people used it",
      "Built a delivery portal in Google Apps Script so runners no longer typed in data by hand, and delivery volume went up 35%",
      "Wrote the project audit, with recommendations for how the next team should spend its people and money",
    ],
    tags: ["Web Development", "Team Collaboration", "Process Automation", "Google Apps Script"],
  },
  {
    org: "Ateneo Gabay", role: "Logistics Head, 16th Scholars' Week", category: "leadership",
    start: "2025-11", end: "2026-04",
    bullets: [
      "Ran logistics and tech for five campus-wide events with 304 attendees in total, including a 118-person gathering night",
      "Led the logistics team on event days and planned the backups",
      "Booked the venues, and ran lights and sound alone for 5 hours without a technical failure",
    ],
    tags: ["Logistics Management", "Team Collaboration", "Event Execution"],
  },
  {
    org: "SOBO (Student Venture)", role: "Co-Founder and Student Entrepreneur", category: "leadership",
    start: "2024-04", end: "2024-04",
    bullets: [
      "Co-founded and ran a short retail venture that made a five-figure (PHP) net profit in 72 hours",
      "Handled supply and forecast demand, to keep stock moving and waste low",
    ],
    tags: ["Entrepreneurship", "Supply Chain Logistics", "Financial Forecasting"],
  },
];

/** All entries, newest first (by start date; ongoing roles first on ties). */
export const experience: ExperienceEntry[] = [...entries].sort((a, b) => {
  if (a.start !== b.start) return a.start < b.start ? 1 : -1;
  return (a.end ?? "9999") < (b.end ?? "9999") ? 1 : -1;
});

export const categoryLabels: Record<ExperienceCategory, string> = {
  work: "Work",
  leadership: "Leadership",
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatMonth(ym: string): string {
  const [y, m] = ym.split("-");
  return `${MONTHS[Number(m) - 1]} ${y}`;
}

export function formatRange(e: Pick<ExperienceEntry, "start" | "end">): string {
  if (e.end === e.start) return formatMonth(e.start);
  return `${formatMonth(e.start)} - ${e.end ? formatMonth(e.end) : "Present"}`;
}

/** The main current work role (for the home page): the ongoing one at Ritual Matcha, not the newest side role. */
export const latestRole = experience.find((e) => e.category === "work" && e.org === "Ritual Matcha Co." && e.end === null)!;

export const educationEntries = [
  { institution: "Ateneo de Manila University", degree: "BS Management Engineering (honors program)", period: "Jul 2025 - Present", note: "Director's List, 3x Dean's Lister" },
  { institution: "Grace Christian College", degree: "Senior High School (grades 11 to 12), STEM", period: "2023 - 2025", note: "Honors class, 96.17% GPA, graduated top 4" },
];

export const certifications = [
  { name: "Forward Program Graduate", issuer: "McKinsey & Company", date: "Jun 2026" },
  { name: "Power BI Data Analyst (PL-300) exam prep course", issuer: "Microsoft", date: "Jul 2025" },
  { name: "Power BI Essential Training", issuer: "National Association of State Boards of Accountancy (NASBA)", date: "Jul 2025" },
  { name: "Data Analytics for Business Professionals", issuer: "National Association of State Boards of Accountancy (NASBA)", date: "Jul 2025" },
  { name: "Business Analysis Foundations", issuer: "National Association of State Boards of Accountancy (NASBA)", date: "Jul 2025" },
  { name: "Consulting Foundations: Client Management and Relationships", issuer: "National Association of State Boards of Accountancy (NASBA)", date: "Jul 2025" },
  { name: "Project Management Foundations", issuer: "National Association of State Boards of Accountancy (NASBA)", date: "Jul 2025" },
  { name: "Six Sigma White Belt", issuer: "The Council for Six Sigma Certification (CSSC)", date: "Jul 2025" },
  { name: "Unreal Engine 5 C++ Developer: Learn C++ & Make Video Games", issuer: "Udemy", date: "Aug 2022" },
  { name: "Java Masterclass 2025: 130+ Hours of Expert Lessons", issuer: "Udemy", date: "Jul 2022" },
  { name: "Microsoft Access Complete Beginner to Advanced", issuer: "Udemy", date: "Jul 2020" },
  { name: "Microsoft Excel - Excel from Beginner to Advanced", issuer: "Udemy", date: "Jun 2020" },
];

/** Four headline numbers for each Experience filter, all taken from the entries above. */
export const roleStats: Record<ExperienceCategory, { value: string; label: string }[]> = {
  work: [
    { value: "2 months", label: "to move Ritual Matcha off 10+ spreadsheets" },
    { value: "30+", label: "clients in the US, UK and Singapore" },
    { value: "1,000+", label: "messages a week automated at GoRocky" },
    { value: "8 → 1 min", label: "to receive a delivery at Ritual Matcha" },
  ],
  leadership: [
    { value: "44", label: "people led across 6 committees" },
    { value: "832", label: "members recruited, up 24% on the year before" },
    { value: "142", label: "camp applicants, the most on record" },
    { value: "17", label: "people in the department I led" },
  ],
};

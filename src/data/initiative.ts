/**
 * The overlapping timeline on the home page: what ran in parallel, by month.
 * Facts come from the résumé, src/data/experience.ts, src/data/about.ts and src/data/achievements.ts.
 * `end: null` means still going; no `end` means a single event, drawn as a marker.
 * Short bars have their name to the left, so on the scrolling timeline leave room for it after the previous item in the row.
 */
/** `row` is the line within its group on the scrolling timeline, where items that don't collide share one. */
export type Item = { name: string; start: string; end?: string | null; row: number };
/** `type` picks the group's colour ([data-type] in globals.css). */
export type Track = { label: string; type: "school" | "work" | "contest" | "lead"; summary: string; items: Item[] };

export const years = [2021, 2022, 2023, 2024, 2025, 2026];

export const tracks: Track[] = [
  {
    label: "School and awards",
    type: "school",
    summary: "Honors class, then an honors program at Ateneo",
    items: [
      { name: "High school honors class", start: "2021-01", end: "2025-06", row: 1 },
      { name: "Ateneo, Management Engineering", start: "2025-07", end: null, row: 1 },
      { name: "Director's List, top 150", start: "2025-03", row: 2 },
      { name: "Archer Achiever, top 100", start: "2025-05", row: 3 },
      { name: "YES science award", start: "2025-10", row: 2 },
    ],
  },
  {
    label: "Clients and jobs",
    type: "work",
    summary: "My own studio from age 13, then internships and consulting",
    items: [
      { name: "Klick n Code, my own studio", start: "2021-03", end: "2026-04", row: 1 },
      { name: "BetDEX Labs", start: "2022-06", end: "2022-07", row: 2 },
      { name: "SOBO, co-founder", start: "2024-04", end: "2024-04", row: 3 },
      { name: "TLB Kitchen", start: "2024-06", end: "2025-08", row: 2 },
      { name: "Horsepower Contractors", start: "2025-04", end: "2025-05", row: 3 },
      { name: "Primer Group internship", start: "2025-05", end: "2025-06", row: 4 },
      { name: "Amada Corporation", start: "2025-06", end: "2025-07", row: 5 },
      { name: "GoRocky internship", start: "2026-01", end: "2026-04", row: 3 },
      { name: "Ritual Matcha, intern", start: "2026-03", end: "2026-07", row: 4 },
      { name: "Ritual Matcha, systems consultant", start: "2026-07", end: null, row: 5 },
      { name: "E-Jeep Tracker, app developer", start: "2026-12", end: null, row: 2 },
    ],
  },
  {
    label: "Competitions",
    type: "contest",
    summary: "Robotics, hackathons and case competitions",
    items: [
      { name: "FIRST LEGO League Philippines, 1st", start: "2024-02", row: 1 },
      { name: "FIRST LEGO League Open European Championship, 7th", start: "2024-05", row: 2 },
      { name: "FIRST LEGO League Philippines, 5th", start: "2025-02", row: 3 },
      { name: "Nestlé ACTS, Top 25", start: "2025-10", row: 1 },
      { name: "Ship or Be Shipped, 2 bounties", start: "2025-12", row: 2 },
      { name: "L'Oréal Brandstorm, Top 24", start: "2026-03", row: 3 },
      { name: "FUSION, 1st runner-up", start: "2026-08", row: 1 },
      { name: "Case Consilium, top 4%", start: "2026-09", row: 2 },
      { name: "BPI DataWave, Top 5", start: "2026-11", row: 3 },
    ],
  },
  {
    label: "Student leadership",
    type: "lead",
    summary: "Robotics, clubs and student council in high school, then organizations at Ateneo",
    items: [
      // Grade 11 (2023-24), then grade 12 (2024-25)
      { name: "Robotics team member", start: "2023-06", end: "2024-05", row: 1 },
      { name: "Herodotus Club Vice President", start: "2023-06", end: "2024-05", row: 2 },
      { name: "Council Recreational Vice Chairman", start: "2023-06", end: "2024-05", row: 3 },
      { name: "Computer Club Vice President", start: "2023-06", end: "2024-05", row: 4 },
      { name: "Grace Journal Layout Editor", start: "2023-06", end: "2024-05", row: 5 },
      { name: "Robotics team leader", start: "2024-06", end: "2025-06", row: 1 },
      { name: "Herodotus Club President", start: "2024-06", end: "2025-06", row: 2 },
      { name: "Council Cultural Chairman", start: "2024-06", end: "2025-06", row: 3 },
      // Ateneo, with the roles listed under Volunteering on LinkedIn
      // Ran to June, drawn to May so it meets the Associate VP bar instead of sitting under it
      { name: "Celadon, junior analyst", start: "2025-09", end: "2026-05", row: 1 },
      { name: "Celadon Rose Sale, operations", start: "2025-09", end: "2026-03", row: 4 },
      { name: "Celaball, recruitment committee", start: "2025-09", end: "2026-06", row: 6 },
      { name: "Ateneo Gabay, logistics head", start: "2025-11", end: "2026-04", row: 5 },
      { name: "ME Association, recruitment", start: "2026-06", end: "2026-10", row: 8 },
      { name: "Celadon, Associate VP", start: "2026-06", end: null, row: 1 },
      { name: "Recruitment Week, project manager", start: "2026-06", end: "2026-09", row: 7 },
      { name: "Jade Business Summit, team head", start: "2026-07", end: null, row: 2 },
      { name: "LEADS camp, recruitment head", start: "2026-09", end: null, row: 3 },
      { name: "ACSC, stage", start: "2026-09", end: null, row: 4 },
      { name: "TEDx, web head", start: "2026-11", end: null, row: 5 },
    ],
  },
];

/** `slug` opens that project's window (src/data/projects.ts). Without one the name shows as plain text. */
export type Repo = { at: string; name: string; slug?: string };

/**
 * Every project on GitHub under Koala3353, by the month its repo was created, as of 2026-12-25. Forks and the
 * profile README are left out. Update by hand when it grows. A private repo is named only if the site already
 * shows that project; the rest are just counted, in `unnamed`.
 */
export const repos: Repo[] = [
  { at: "2021-06", name: "Fighting Discord Bot", slug: "fighting-discord-bot" },
  { at: "2021-07", name: "ELO Discord Bot", slug: "elo-discord-bot" },
  { at: "2021-08", name: "Userphone Discord Bot", slug: "userphone-discord-bot" },
  { at: "2022-03", name: "Invite Tracker Discord Bot", slug: "invite-tracker-discord-bot" },
  { at: "2022-03", name: "Kaijuto Era Discord Bot", slug: "kaijuto-era-discord-bot" },
  { at: "2022-03", name: "F1X Discord Bot", slug: "f1x-discord-bot" },
  { at: "2022-05", name: "Google Sheet Credentials Maker", slug: "google-sheet-credentials-maker" },
  { at: "2022-07", name: "BetDUX Discord Bot", slug: "betdux-discord-bot" },
  { at: "2023-03", name: "TRF Discord Bot", slug: "trf-discord-bot" },
  { at: "2023-03", name: "3v3 Rank Discord Bot", slug: "3v3-rank-discord-bot" },
  { at: "2024-02", name: "FLL Website", slug: "fll-website" },
  { at: "2024-05", name: "SPARK Music App", slug: "spark-music-app" },
  { at: "2024-07", name: "The Little Baker Kitchen", slug: "bakery-website" },
  { at: "2024-07", name: "Resource Tracker Discord Bot", slug: "resource-tracker-discord-bot" },
  { at: "2024-07", name: "Portfolio Website", slug: "portfolio-website" },
  { at: "2024-07", name: "Klick N Code", slug: "klick-n-code" },
  { at: "2024-07", name: "Dashboard Template", slug: "dashboard-template" },
  { at: "2024-07", name: "Multipurpose Discord Bot", slug: "multipurpose-discord-bot" },
  { at: "2024-08", name: "RPG Discord Bot", slug: "rpg-discord-bot" },
  { at: "2025-02", name: "BlueHaven App", slug: "bluehaven-app" },
  { at: "2025-03", name: "Chess Game", slug: "chess-game" },
  { at: "2025-04", name: "Excel Summarizer", slug: "excel-summarizer" },
  { at: "2025-10", name: "TLB Kitchen API", slug: "tlb-kitchen-api" },
  { at: "2025-11", name: "EJK Heatmap PH", slug: "ejk-heatmap-ph" },
  { at: "2025-11", name: "Ateneo Eats", slug: "ateneo-eats" },
  { at: "2025-11", name: "CodeHonesty", slug: "codehonesty" },
  { at: "2025-12", name: "MediGuard AI", slug: "mediguard-ai" },
  { at: "2025-12", name: "Ripe FX", slug: "ripe-fx" },
  { at: "2025-12", name: "Celadon Rose Sale System", slug: "celadon-rose-sale-system" },
  { at: "2025-12", name: "Celadon Rose Sale API" },
  { at: "2025-12", name: "kbrigado.links", slug: "kbrigado-links" },
  { at: "2026-02", name: "Proof of Purchase API", slug: "proof-of-purchase-api" },
  { at: "2026-02", name: "Poker Chips Tracker" },
  { at: "2026-02", name: "POP Portal", slug: "pop-portal" },
  { at: "2026-02", name: "Kolmi", slug: "kolmi" },
  { at: "2026-06", name: "Budge", slug: "budge" },
  { at: "2026-06", name: "Splurge", slug: "splurge" },
  { at: "2026-07", name: "Vaultie", slug: "vaultie" },
  { at: "2026-07", name: "AISIS Enlistment Planner" },
  { at: "2026-07", name: "Bulok", slug: "bulok" },
  { at: "2026-07", name: "TabiFlow Japan", slug: "tabiflow-japan" },
  { at: "2026-07", name: "Scht", slug: "scht" },
  { at: "2026-07", name: "Kandama Market Entry Model", slug: "kandama-market-entry-model" },
  { at: "2026-08", name: "Celadon Website", slug: "celadon-website" },
  { at: "2026-08", name: "Celaville Wrapped" },
  { at: "2026-08", name: "Celaville CTW", slug: "celaville-ctw" },
  { at: "2026-10", name: "Celadon PM Toolkit" },
  { at: "2026-10", name: "HE Venue Explorer", slug: "he-venue-explorer" },
  { at: "2026-10", name: "RMC Platform", slug: "rmc-platform" },
  { at: "2026-10", name: "LEADS Applicant Portal", slug: "leads-applicant-portal" },
  { at: "2026-10", name: "For You Delivery Model", slug: "for-you-delivery-model" },
  { at: "2026-11", name: "Lutong Bahay Share", slug: "lutong-bahay-share" },
  { at: "2026-11", name: "CEDA Request Desk", slug: "ceda-console" },
  { at: "2026-11", name: "Tuft", slug: "tuft" },
  { at: "2026-11", name: "Setstamp", slug: "setstamp" },
  { at: "2026-11", name: "TEDx Core Team Workspace" },
];
const unnamed = ["2026-02", "2026-06", "2026-07", "2026-09", "2026-12"];
const publicCode = 53;
/** Repos also published as websites with GitHub Pages, each checked as loading on 2026-12-25. */
const websites = 30;

const repoMonths = [...new Set([...repos.map((r) => r.at), ...unnamed])].sort();
/** How many were started in each month, and the names that can be shown. */
export const repoStarts = repoMonths.map((at) => {
  const names = repos.filter((r) => r.at === at).map((r) => r.name);
  return { at, names, n: names.length + unnamed.filter((m) => m === at).length };
});

/** The busiest month, marked down the whole chart. */
export const peak = {
  at: "2026-03",
  label: "March 2026",
  body: "In one month I had **two internships**, my own business, a **national semifinalist** spot at L'Oréal Brandstorm and **three student org projects**, on top of my first year in *Ateneo's most prestigious and hardest course*.",
};

export const grades = [
  { value: "3.61", label: "grade average out of 4.00 at Ateneo, and 2x Dean's Lister" },
  { value: "96.17%", label: "high school average, top 4 of the batch" },
  { value: "Top 150", label: "of Ateneo's entrance exam takers, on the Director's List" },
  { value: "Top 100", label: "in De La Salle University's entrance exam, as an Archer Achiever" },
];

const thisYear = String(years[years.length - 1]);
export const repoStats = [
  { value: repos.length + unnamed.length, label: "projects" },
  { value: repoStarts.filter((m) => m.at.startsWith(thisYear)).reduce((n, m) => n + m.n, 0), label: `started in ${thisYear}` },
  { value: publicCode, label: "with public code" },
  { value: websites, label: "live as websites" },
];

/** Months since the start of the timeline. */
export const month = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return (y - years[0]) * 12 + m - 1;
};
export const TOTAL = years.length * 12;
/** "March 2026", from a month index. */
export const monthName = (i: number) =>
  new Date(Date.UTC(years[0], i, 15)).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

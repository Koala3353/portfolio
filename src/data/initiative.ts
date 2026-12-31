/**
 * The overlapping timeline on the home page: what ran in parallel, by month.
 * Facts come from the résumé, src/data/experience.ts, src/data/about.ts and src/data/achievements.ts.
 * `end: null` means still going; no `end` means a single event, drawn as a marker.
 * Short bars have their name to the left, so on the scrolling timeline leave room for it after the previous item in the row.
 */
/** `row` is the line within its group on the scrolling timeline, where items that don't collide share one. */
export type Item = {
  name: string;
  start: string;
  end?: string | null;
  row: number;
  /** What it means to someone who doesn't know the organization, title or competition. Shown as the timeline reaches it. */
  gloss?: { head: string; text: string };
};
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
      { name: "Ateneo, Management Engineering", start: "2025-07", end: null, row: 1,
        gloss: { head: "An honors degree program", text: "Ateneo calls it its most prestigious undergraduate program, and about half of each batch finishes. I'm a 3x Dean's Lister in it." } },
      { name: "Director's List, top 150", start: "2025-03", row: 2,
        gloss: { head: "Top 150 in the entrance exam", text: "Ateneo is one of the Philippines' top universities. This list goes to 150 of the people who take its exam." } },
      { name: "Archer Achiever, top 100", start: "2025-05", row: 3,
        gloss: { head: "Top 100 in the entrance exam", text: "The same kind of honor from De La Salle, another of the country's top universities." } },
      { name: "YES science award", start: "2025-10", row: 2 },
    ],
  },
  {
    label: "Clients and jobs",
    type: "work",
    summary: "My own studio from age 13, then internships and consulting",
    items: [
      { name: "Klick n Code, my own studio", start: "2021-03", end: "2026-04", row: 1,
        gloss: { head: "30+ paying clients", text: "A software studio I started at 13. The clients were in the US, UK and Singapore." } },
      { name: "BetDEX Labs", start: "2022-06", end: "2022-07", row: 2,
        gloss: { head: "Hired in high school", text: "A paid contract to build a bot for the company's community. It cut manual data work by 70%." } },
      { name: "SOBO, co-founder", start: "2024-04", end: "2024-04", row: 3 },
      { name: "TLB Kitchen", start: "2024-06", end: "2025-08", row: 2 },
      { name: "Horsepower Contractors", start: "2025-04", end: "2025-05", row: 3 },
      { name: "Primer Group internship", start: "2025-05", end: "2025-06", row: 4 },
      { name: "Amada Corporation", start: "2025-06", end: "2025-07", row: 5 },
      { name: "GoRocky internship", start: "2026-01", end: "2026-04", row: 3,
        gloss: { head: "Leadership approved a new venture", text: "They used the financial model I built as an intern at this startup with German founders." } },
      { name: "Ritual Matcha, intern", start: "2026-03", end: "2026-07", row: 4 },
      { name: "Ritual Matcha, systems consultant", start: "2026-07", end: null, row: 5,
        gloss: { head: "From intern to in charge", text: "The founders had me lead the move off 10+ spreadsheets, at a supplier to 500+ cafés." } },
      { name: "adeli Academy", start: "2026-12", end: null, row: 3,
        gloss: { head: "I own the systems behind it", text: "The website, forms, data and search for a consultancy that helps Filipino students get into universities abroad." } },
      { name: "E-Jeep Tracker, app developer", start: "2026-12", end: null, row: 2 },
    ],
  },
  {
    label: "Competitions",
    type: "contest",
    summary: "Robotics, hackathons and case competitions",
    items: [
      { name: "FIRST LEGO League Philippines, 1st", start: "2024-02", row: 1,
        gloss: { head: "1st place", text: "FIRST LEGO League is a robotics competition held around the world. This was the Philippine round." } },
      { name: "FIRST LEGO League Open European Championship, 7th", start: "2024-05", row: 2,
        gloss: { head: "7th place, in Norway", text: "An international robotics championship, against school teams from other countries." } },
      { name: "FIRST LEGO League Philippines, 5th", start: "2025-02", row: 3 },
      { name: "Nestlé ACTS, Top 25", start: "2025-10", row: 1,
        gloss: { head: "Top 25 in the country", text: "A sustainability case competition run with Nestlé Philippines. I was the team leader." } },
      { name: "Ship or Be Shipped, 2 bounties", start: "2025-12", row: 2,
        gloss: { head: "Two wins, competing alone", text: "A 24-hour hackathon. The other teams had four people." } },
      { name: "L'Oréal Brandstorm, Top 24", start: "2026-03", row: 3,
        gloss: { head: "Top 24 of 5,000+ teams", text: "L'Oréal's student innovation competition runs worldwide. In the Philippine round, we were one of the youngest teams left." } },
      { name: "FUSION, 1st runner-up", start: "2026-08", row: 1,
        gloss: { head: "2nd place overall", text: "A marketing case competition. I led a team of first-timers against older university students." } },
      { name: "Case Consilium, top 4%", start: "2026-09", row: 2,
        gloss: { head: "Top 4% worldwide", text: "A strategy case competition with 5,861+ entrants. I led the team to the international semifinals." } },
      { name: "BPI DataWave, Top 5", start: "2026-11", row: 3,
        gloss: { head: "Top 5 of 200+ teams", text: "Run by one of the largest banks in the Philippines, which offered me a job for after graduation." } },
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
      { name: "Council Recreational Vice Chairman", start: "2023-06", end: "2024-05", row: 3,
        gloss: { head: "Student council and two clubs", text: "In my second-to-last year of high school I was on the council and vice president of two clubs, all at once." } },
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
      { name: "Celadon, Associate VP", start: "2026-06", end: null, row: 1,
        gloss: { head: "Second-highest role in the department", text: "An associate vice president runs a whole department of the organization. Mine had 17 people." } },
      { name: "Recruitment Week, project manager", start: "2026-06", end: "2026-09", row: 7,
        gloss: { head: "The highest role on the project", text: "A project manager here answers for all of it. I directed 44 people in 6 committees, and 832 members joined." } },
      { name: "Jade Business Summit, team head", start: "2026-07", end: null, row: 2 },
      { name: "LEADS camp, recruitment head", start: "2026-09", end: null, row: 3,
        gloss: { head: "A record 142 applicants", text: "I head one of the camp's teams, the one that brings people in. The year before, about 85 applied." } },
      { name: "ACSC, stage", start: "2026-09", end: null, row: 4 },
      { name: "TEDx, web head", start: "2026-11", end: null, row: 5 },
    ],
  },
];

export type Repo = { at: string; name: string };

/**
 * Every project on GitHub under Koala3353, by the month its repo was created, as of 2026-12-25. Forks and the
 * profile README are left out. Update by hand when it grows. A private repo is named only if the site already
 * shows that project; the rest are just counted, in `unnamed`.
 */
export const repos: Repo[] = [
  { at: "2021-06", name: "Fighting Discord Bot" },
  { at: "2021-07", name: "ELO Discord Bot" },
  { at: "2021-08", name: "Userphone Discord Bot" },
  { at: "2022-03", name: "Invite Tracker Discord Bot" },
  { at: "2022-03", name: "Kaijuto Era Discord Bot" },
  { at: "2022-03", name: "F1X Discord Bot" },
  { at: "2022-05", name: "Google Sheet Credentials Maker" },
  { at: "2022-07", name: "BetDUX Discord Bot" },
  { at: "2023-03", name: "TRF Discord Bot" },
  { at: "2023-03", name: "3v3 Rank Discord Bot" },
  { at: "2024-02", name: "FLL Website" },
  { at: "2024-05", name: "SPARK Music App" },
  { at: "2024-07", name: "The Little Baker Kitchen" },
  { at: "2024-07", name: "Resource Tracker Discord Bot" },
  { at: "2024-07", name: "Portfolio Website" },
  { at: "2024-07", name: "Klick N Code" },
  { at: "2024-07", name: "Dashboard Template" },
  { at: "2024-07", name: "Multipurpose Discord Bot" },
  { at: "2024-08", name: "RPG Discord Bot" },
  { at: "2025-02", name: "BlueHaven App" },
  { at: "2025-03", name: "Chess Game" },
  { at: "2025-04", name: "Excel Summarizer" },
  { at: "2025-10", name: "TLB Kitchen API" },
  { at: "2025-11", name: "EJK Heatmap PH" },
  { at: "2025-11", name: "Ateneo Eats" },
  { at: "2025-11", name: "CodeHonesty" },
  { at: "2025-12", name: "MediGuard AI" },
  { at: "2025-12", name: "Ripe FX" },
  { at: "2025-12", name: "Celadon Rose Sale System" },
  { at: "2025-12", name: "Celadon Rose Sale API" },
  { at: "2025-12", name: "kbrigado.links" },
  { at: "2026-02", name: "Proof of Purchase API" },
  { at: "2026-02", name: "Poker Chips Tracker" },
  { at: "2026-02", name: "POP Portal" },
  { at: "2026-02", name: "Kolmi" },
  { at: "2026-06", name: "Budge" },
  { at: "2026-06", name: "Splurge" },
  { at: "2026-07", name: "Vaultie" },
  { at: "2026-07", name: "AISIS Enlistment Planner" },
  { at: "2026-07", name: "Bulok" },
  { at: "2026-07", name: "TabiFlow Japan" },
  { at: "2026-07", name: "Scht" },
  { at: "2026-07", name: "Kandama Market Entry Model" },
  { at: "2026-08", name: "Celadon Website" },
  { at: "2026-08", name: "Celaville Wrapped" },
  { at: "2026-08", name: "Celaville CTW" },
  { at: "2026-10", name: "Celadon PM Toolkit" },
  { at: "2026-10", name: "HE Venue Explorer" },
  { at: "2026-10", name: "RMC Platform" },
  { at: "2026-10", name: "LEADS Applicant Portal" },
  { at: "2026-10", name: "For You Delivery Model" },
  { at: "2026-11", name: "Lutong Bahay Share" },
  { at: "2026-11", name: "CEDA Request Desk" },
  { at: "2026-11", name: "Tuft" },
  { at: "2026-11", name: "Setstamp" },
  { at: "2026-11", name: "TEDx Core Team Workspace" },
];
const unnamed = ["2026-02", "2026-06", "2026-07", "2026-09", "2026-12"];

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
  body: "In one month I had **two internships**, my own business, a **national semifinalist** spot at L'Oréal Brandstorm and **three student org projects**, on top of my first year in the program *Ateneo itself calls its most prestigious*. Only about half of each starting batch graduates from it.",
};

/**
 * Entrance exam results. Ateneo's 23,000+ is Keene's own figure (25 Dec 2026); the last count found in the news
 * was over 17,000 in 2014. De La Salle's 16,000 is Keene's own figure; the last
 * published count found was around 15,000 for 2018-19 (BusinessMirror, 18 Feb 2018).
 */
export const examResults = [
  {
    value: "Top 150",
    title: "in Ateneo de Manila University's entrance exam",
    note: "Named to the **Director's List**. **23,000+ people** took the exam.",
  },
  {
    value: "Top 100",
    title: "in De La Salle University's entrance exam",
    note: "Named an **Archer Achiever**. **16,000 people** took the exam that year.",
  },
];

export const grades = [
  { value: "3.61", label: "grade average out of 4.00 at Ateneo, and 3x Dean's Lister" },
  { value: "96.17%", label: "high school average, top 4 of the batch" },
];

/** Months since the start of the timeline. */
export const month = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return (y - years[0]) * 12 + m - 1;
};
export const TOTAL = years.length * 12;
/** Every item with an explanation, in the order the timeline reaches them. */
export const glosses = tracks
  .flatMap((t) => t.items.flatMap((b) => (b.gloss ? [{ ...b.gloss, name: b.name, type: t.type, from: month(b.start) }] : [])))
  .sort((a, b) => a.from - b.from);
/** The ones phones show first, before the full timeline is opened. */
export const shortList = [
  "Klick n Code, my own studio",
  "FIRST LEGO League Open European Championship, 7th",
  "GoRocky internship",
  "L'Oréal Brandstorm, Top 24",
  "Recruitment Week, project manager",
  "Ritual Matcha, systems consultant",
  "BPI DataWave, Top 5",
];
/** "March 2026", from a month index. */
export const monthName = (i: number) =>
  new Date(Date.UTC(years[0], i, 15)).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

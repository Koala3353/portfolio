/**
 * The overlapping timeline on the home page: what ran in parallel, by month.
 * Facts come from the résumé, src/data/experience.ts, src/data/about.ts and src/data/achievements.ts.
 * `end: null` means still going; no `end` means a single event, drawn as a marker.
 * Names sit to the left of their bar, so keep the ones that start before 2025 under about 24 characters.
 */
/** `row` is the line within its group on the scrolling timeline, where items that don't collide share one. */
export type Item = { name: string; start: string; end?: string | null; row: number };
export type Track = { label: string; summary: string; items: Item[] };

export const years = [2021, 2022, 2023, 2024, 2025, 2026];

export const tracks: Track[] = [
  {
    label: "School and awards",
    summary: "Honors class, then an honors program at Ateneo",
    items: [
      { name: "High school honors class", start: "2021-01", end: "2025-06", row: 1 },
      { name: "Ateneo, Management Engineering", start: "2025-07", end: null, row: 1 },
      { name: "Director's List, top 150", start: "2025-03", row: 2 },
      { name: "Archer Achiever, top 100", start: "2025-05", row: 3 },
    ],
  },
  {
    label: "Clients and jobs",
    summary: "My own studio from age 13, then internships and consulting",
    items: [
      { name: "Klick n Code, my own studio", start: "2021-03", end: "2026-04", row: 1 },
      { name: "BetDEX Labs", start: "2022-06", end: "2022-07", row: 2 },
      { name: "TLB Kitchen", start: "2024-06", end: "2025-08", row: 2 },
      { name: "Horsepower Contractors", start: "2025-04", end: "2025-05", row: 3 },
      { name: "Primer Group internship", start: "2025-05", end: "2025-06", row: 4 },
      { name: "Amada Corporation", start: "2025-06", end: "2025-07", row: 5 },
      { name: "GoRocky internship", start: "2026-01", end: "2026-04", row: 3 },
      { name: "Ritual Matcha", start: "2026-03", end: null, row: 4 },
    ],
  },
  {
    label: "Competitions",
    summary: "Robotics, hackathons and case competitions, plus Top 5 of 200+ at BPI DataWave in 2026",
    items: [
      { name: "National robotics, 1st", start: "2024-02", row: 1 },
      { name: "Robotics in Norway, 7th", start: "2024-05", row: 2 },
      { name: "National robotics, 5th", start: "2025-02", row: 1 },
      { name: "Nestlé ACTS, Top 25", start: "2025-10", row: 2 },
      { name: "Ship or Be Shipped, 2 bounties", start: "2025-12", row: 3 },
      { name: "L'Oréal Brandstorm, Top 24", start: "2026-03", row: 1 },
      { name: "FUSION, 1st runner-up", start: "2026-08", row: 2 },
      { name: "Case Consilium, top 4%", start: "2026-09", row: 3 },
    ],
  },
  {
    label: "Student leadership",
    summary: "Robotics team and student council, then organizations at Ateneo",
    items: [
      { name: "Robotics, clubs", start: "2023-06", end: "2025-06", row: 1 },
      { name: "Ateneo Celadon", start: "2025-09", end: null, row: 1 },
      { name: "Ateneo Gabay, Scholars' Week", start: "2025-11", end: "2026-04", row: 2 },
      { name: "LEADS leadership camp", start: "2026-09", end: null, row: 3 },
      { name: "TEDxAteneodeManilaU", start: "2026-11", end: null, row: 4 },
    ],
  },
];

/**
 * Sites published with GitHub Pages under Koala3353, each checked as loading on 2026-12-25
 * (24 public repos, 6 private; only the count is shown). Update by hand when it grows.
 */
export const pagesSites = {
  count: 30,
  publicCode: 24,
  /** How many were started in each month (when the repo was created). */
  started: [
    { at: "2024-02", n: 1 },
    { at: "2024-07", n: 4 },
    { at: "2025-11", n: 2 },
    { at: "2025-12", n: 2 },
    { at: "2026-02", n: 3 },
    { at: "2026-06", n: 3 },
    { at: "2026-07", n: 4 },
    { at: "2026-08", n: 3 },
    { at: "2026-09", n: 1 },
    { at: "2026-10", n: 2 },
    { at: "2026-11", n: 4 },
    { at: "2026-12", n: 1 },
  ],
};

/** The busiest month, marked down the whole chart. */
export const peak = {
  at: "2026-03",
  label: "March 2026",
  body: "In one month I had **two internships**, my own studio, a **national semifinal** and **three student event teams**, on top of my *first year at Ateneo*.",
};

export const grades = [
  { value: "3.61", label: "grade average out of 4.00 at Ateneo, and 2x Dean's Lister" },
  { value: "96.17%", label: "high school average, top 4 of the batch" },
  { value: "Top 150", label: "of Ateneo's entrance exam takers, on the Director's List" },
  { value: "Top 100", label: "in De La Salle University's entrance exam, as an Archer Achiever" },
];

const thisYear = String(years[years.length - 1]);
export const siteStats = [
  { value: pagesSites.count, label: "live now" },
  { value: pagesSites.started.filter((m) => m.at.startsWith(thisYear)).reduce((n, m) => n + m.n, 0), label: `started in ${thisYear}` },
  { value: pagesSites.publicCode, label: "with public code" },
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

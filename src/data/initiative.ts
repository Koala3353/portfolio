/**
 * The overlapping timeline on the home page: what ran in parallel, by month.
 * Facts come from the résumé, src/data/experience.ts, src/data/about.ts and src/data/achievements.ts.
 * `end: null` means still going; no `end` means a single event, drawn as a marker.
 * Names sit to the left of their bar, so keep the ones that start before 2025 under about 24 characters.
 */
export type Item = { name: string; start: string; end?: string | null };
export type Track = { label: string; summary: string; items: Item[] };

export const years = [2021, 2022, 2023, 2024, 2025, 2026];

export const tracks: Track[] = [
  {
    label: "School",
    summary: "Honors class, then an honors program at Ateneo",
    items: [
      { name: "High school honors class", start: "2021-01", end: "2025-06" },
      { name: "Ateneo, Management Engineering", start: "2025-07", end: null },
    ],
  },
  {
    label: "Clients and jobs",
    summary: "My own studio from age 13, then internships and consulting",
    items: [
      { name: "Klick n Code, my own studio", start: "2021-03", end: "2026-04" },
      { name: "BetDEX Labs", start: "2022-06", end: "2022-07" },
      { name: "TLB Kitchen", start: "2024-06", end: "2025-08" },
      { name: "Horsepower Contractors", start: "2025-04", end: "2025-05" },
      { name: "Primer Group internship", start: "2025-05", end: "2025-06" },
      { name: "Amada Corporation", start: "2025-06", end: "2025-07" },
      { name: "GoRocky internship", start: "2026-01", end: "2026-04" },
      { name: "Ritual Matcha", start: "2026-03", end: null },
    ],
  },
  {
    label: "Competitions",
    summary: "Robotics, hackathons and case competitions, plus Top 5 of 200+ at BPI DataWave in 2026",
    items: [
      { name: "National robotics, 1st", start: "2024-02" },
      { name: "Robotics in Norway, 7th", start: "2024-05" },
      { name: "National robotics, 5th", start: "2025-02" },
      { name: "Nestlé ACTS, Top 25", start: "2025-10" },
      { name: "Ship or Be Shipped, 2 bounties", start: "2025-12" },
      { name: "L'Oréal Brandstorm, Top 24", start: "2026-03" },
      { name: "FUSION, 1st runner-up", start: "2026-08" },
      { name: "Case Consilium, top 4%", start: "2026-09" },
    ],
  },
  {
    label: "Student leadership",
    summary: "Robotics team and student council, then organizations at Ateneo",
    items: [
      { name: "Robotics, clubs", start: "2023-06", end: "2025-06" },
      { name: "Ateneo Celadon", start: "2025-09", end: null },
      { name: "Ateneo Gabay, Scholars' Week", start: "2025-11", end: "2026-04" },
      { name: "LEADS leadership camp", start: "2026-09", end: null },
      { name: "TEDxAteneodeManilaU", start: "2026-11", end: null },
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

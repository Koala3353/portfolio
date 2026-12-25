/**
 * The year-by-year section on the home page. Facts come from the résumé, src/data/experience.ts,
 * src/data/about.ts and src/data/achievements.ts. Years are enough: `to` is left out for one-year items
 * and null for things still going.
 */
export type Entry = {
  name: string;
  /** A short result or context, shown after the name. */
  note?: string;
  /** A figure worth showing large (grades). */
  big?: string;
  from: number;
  to?: number | null;
};
export type Lane = { label: string; entries: Entry[] };

export const years = [2021, 2022, 2023, 2024, 2025, 2026];

export const lanes: Lane[] = [
  {
    label: "School",
    entries: [
      { name: "Honors class", note: "every year of high school", from: 2021, to: 2025 },
      { big: "96.17%", name: "high school average", note: "top 4 of the batch", from: 2025 },
      { name: "Director's List", note: "top 150 Ateneo applicants", from: 2025 },
      { name: "Archer Achiever", note: "top 100 at De La Salle", from: 2025 },
      { big: "3.61", name: "out of 4.00 at Ateneo", note: "2x Dean's Lister, honors program", from: 2026 },
    ],
  },
  {
    label: "Clients and jobs",
    entries: [
      { name: "Klick n Code", note: "my own studio, started at 13", from: 2021, to: 2026 },
      { name: "BetDEX Labs", note: "contract", from: 2022 },
      { name: "TLB Kitchen", note: "client for over a year", from: 2024, to: 2025 },
      { name: "Primer Group", note: "internship", from: 2025 },
      { name: "Amada and Horsepower", note: "payroll automation", from: 2025 },
      { name: "GoRocky", note: "growth internship", from: 2026 },
      { name: "Ritual Matcha", note: "intern, then consultant", from: 2026, to: null },
    ],
  },
  {
    label: "Competitions",
    entries: [
      { name: "1st in the Philippines", note: "FIRST LEGO League robotics", from: 2024 },
      { name: "7th in Norway", note: "robotics, European open", from: 2024 },
      { name: "5th in the Philippines", note: "robotics", from: 2025 },
      { name: "Top 25", note: "Nestlé ACTS", from: 2025 },
      { name: "2 bounties won", note: "Ship or Be Shipped hackathon", from: 2025 },
      { name: "Top 5 of 200+", note: "BPI DataWave, with a job offer", from: 2026 },
      { name: "Top 24 of 5,000+", note: "L'Oréal Brandstorm", from: 2026 },
      { name: "Top 4% worldwide", note: "Case Consilium", from: 2026 },
      { name: "1st runner-up", note: "FUSION", from: 2026 },
    ],
  },
  {
    label: "Teams and organizations",
    entries: [
      { name: "Robotics team", from: 2023, to: 2025 },
      { name: "Student council", note: "plus a club presidency", from: 2024, to: 2025 },
      { name: "Ateneo Celadon", note: "from committee member to associate vice president", from: 2025, to: null },
      { name: "Scholars' Week", note: "logistics head", from: 2025, to: 2026 },
      { name: "Recruitment Week", note: "led 44 people", from: 2026 },
      { name: "LEADS camp", note: "led recruitment", from: 2026, to: null },
      { name: "TEDx", note: "web development head", from: 2026, to: null },
    ],
  },
];

/**
 * Sites published with GitHub Pages under Koala3353, each checked as loading on 2026-12-25
 * (24 public repos, 6 private; only the count is shown). Update by hand when it grows.
 */
export const pagesSites = { count: 30, publicCode: 24 };

/** The busiest month. */
export const peak = {
  label: "March 2026",
  body: "In one month I had **two internships**, my own studio, a **national semifinal** and **three student event teams**, on top of my *first year at Ateneo*.",
};

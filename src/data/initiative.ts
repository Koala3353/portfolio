/**
 * "I don't wait to be asked" on the home page: every place Keene improved, told the same way.
 * What was there, what replaced it, what Keene did to make it happen, and one result.
 * Facts come from the résumé, src/data/experience.ts and Keene (Dec 2026).
 */
export type Move = {
  where: string;
  role: string;
  before: string;
  after: string;
  /** What Keene did about it. Uses RichText markup. */
  move: string;
  result: string;
  resultLabel: string;
};

export const moves: Move[] = [
  {
    where: "Ritual Matcha",
    role: "Joined as an intern",
    before: "10+ spreadsheets that disagreed",
    after: "One database everyone trusts",
    move: "I __warned the founders__ their dashboards would start timing out within a year and proposed a replacement. *They put me in charge of it.*",
    result: "0",
    resultLabel: "records lost in the move",
  },
  {
    where: "LEADS leadership camp",
    role: "Recruitment and secretariat head",
    before: "Google Forms",
    after: "A full applicant portal",
    move: "I __proposed it__ to the organizers, then *led the 5-person team* that built it.",
    result: "142",
    resultLabel: "applicants, a record and up 67%",
  },
  {
    where: "Celadon Rose Sale",
    role: "Operations committee",
    before: "A Google Form for orders",
    after: "A proper online shop",
    move: "I __pitched a real store__ and built it so every order still lands *in the sheet the team already used*.",
    result: "~850",
    resultLabel: "people used it",
  },
  {
    where: "TEDxAteneodeManilaU",
    role: "Web development head",
    before: "Sheets and shared folders",
    after: "One app for the whole team",
    move: "Tasks, requests and contacts now live __in one place__. I'm also *leading 3 people* on the event's public website.",
    result: "1st",
    resultLabel: "dashboard app its parent association has had",
  },
  {
    where: "Ateneo Celadon",
    role: "Associate vice president",
    before: "No professional website",
    after: "A site, toolkit and link shortener",
    move: "I gave a student organization of 800+ members its __first professional website__, with an applicant portal and a project manager toolkit inside.",
    result: "1st",
    resultLabel: "link shortener by an Ateneo student group",
  },
  {
    where: "GoRocky",
    role: "Growth analyst intern",
    before: "Outreach sent by hand",
    after: "Outreach that sends itself",
    move: "I __took the manual messaging off the team__ and built the *financial model* leadership used to approve a joint venture.",
    result: "1,000+",
    resultLabel: "messages a week, automated",
  },
];

/** "All at once" on the home page: what ran in parallel, by month. `end: null` means still going. */
export type Track = { label: string; summary: string; bars: { name: string; start: string; end: string | null }[]; dots?: { name: string; at: string }[] };

export const tracks: Track[] = [
  {
    label: "School",
    summary: "Honors class through high school, then an honors program at Ateneo",
    bars: [
      { name: "High school, honors class", start: "2021-01", end: "2025-06" },
      { name: "Ateneo, Management Engineering", start: "2025-07", end: null },
    ],
  },
  {
    label: "Clients and jobs",
    summary: "My own studio from age 13, then internships and consulting",
    bars: [
      { name: "Klick n Code, my studio", start: "2021-03", end: "2026-04" },
      { name: "TLB Kitchen", start: "2024-06", end: "2025-08" },
      { name: "GoRocky", start: "2026-01", end: "2026-04" },
      { name: "Ritual Matcha", start: "2026-03", end: null },
    ],
  },
  {
    label: "Competitions",
    summary: "Robotics, hackathons and case competitions",
    bars: [],
    dots: [
      { name: "FIRST LEGO League Philippines, 1st place", at: "2024-02" },
      { name: "FIRST LEGO League Open European Championship in Norway, 7th place", at: "2024-05" },
      { name: "Hack Club Arcade Showcase", at: "2024-08" },
      { name: "FIRST LEGO League Philippines 2025, 5th place", at: "2025-02" },
      { name: "Nestlé ACTS, Top 25", at: "2025-10" },
      { name: "Ship or Be Shipped hackathon, 2 bounties", at: "2025-12" },
      { name: "L'Oréal Brandstorm, Top 24", at: "2026-03" },
      { name: "FUSION, 1st runner-up", at: "2026-08" },
      { name: "Case Consilium, international semifinalist", at: "2026-09" },
    ],
  },
  {
    label: "Student leadership",
    summary: "Robotics team and student council, then four organizations at Ateneo",
    bars: [
      { name: "High school clubs and robotics team", start: "2023-06", end: "2025-06" },
      { name: "Ateneo Celadon", start: "2025-09", end: null },
      { name: "Ateneo Gabay", start: "2025-11", end: "2026-04" },
      { name: "Management Engineering Association", start: "2026-09", end: null },
      { name: "TEDxAteneodeManilaU", start: "2026-11", end: null },
    ],
  },
];

/** The busiest month, marked on the chart. */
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

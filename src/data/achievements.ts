export interface Achievement {
  placement: string;
  title: string;
  org?: string;
  date: string;
  /** ISO-ish value for <time dateTime>. */
  dateTime: string;
  location?: string;
  role?: string;
  description: string;
  featured?: boolean;
}

export interface AchievementGroup {
  id: string;
  title: string;
  subtitle: string;
  items: Achievement[];
}

/** Shown on the Experience page while the Competitions filter is on. */
export const achievementStats = [
  { value: "10", label: "Competition placements" },
  { value: "Top 4%", label: "of 5,861+ entrants, Case Consilium" },
  { value: "Top 24", label: "of 5,000+ teams, Brandstorm" },
  { value: "1st", label: "FIRST LEGO League Philippines 2024" },
];

export const achievementGroups: AchievementGroup[] = [
  {
    id: "case",
    title: "Case competitions",
    subtitle: "Case competitions, a data competition and a hackathon, mostly as team leader.",
    items: [
      {
        placement: "Top 5",
        title: "Finalist, BPI DataWave 2026",
        org: "Bank of the Philippine Islands",
        date: "2026",
        dateTime: "2026",
        description:
          "Top 5 of 200+ teams in a data competition run by one of the largest banks in the Philippines. My team built a working intake and triage desk for data and AI requests. The result came with a job offer.",
        featured: true,
      },
      {
        placement: "Top 4%",
        title: "International Semifinalist, Case Consilium 2026",
        org: "BITS Goa Consulting Club",
        date: "Sep 2026",
        dateTime: "2026-09",
        role: "Team Leader",
        description:
          "Made the international semifinals of Case Consilium 2026, a global strategy case competition, which put us in the top 4% of 5,861+ entrants. Our proposal covered how to enter the market, whether the numbers worked, and how to roll it out.",
      },
      {
        placement: "1st Runner-Up",
        title: "FUSION 2026",
        org: "Junior Entrepreneurs' Marketing Association, De La Salle University",
        date: "Aug 2026",
        dateTime: "2026-08",
        role: "Team Leader",
        description:
          "Led a team of first-time case competitors to 2nd place overall against older university students. I drove the strategy and research behind the marketing plan we presented in the final round.",
      },
      {
        placement: "Top 24",
        title: "National Semifinalist, L'Oréal Brandstorm 2026",
        org: "L'Oréal",
        date: "Mar 2026",
        dateTime: "2026-03",
        role: "Team Leader",
        description:
          "Top 24 of 5,000+ teams in the Philippine round of L'Oréal's global student innovation competition. We represented Ateneo as one of the youngest teams.",
        featured: true,
      },
      {
        placement: "Top 25",
        title: "ACTS '25 Semifinalist",
        org: "Nestlé Philippines",
        date: "Oct 2025",
        dateTime: "2025-10",
        role: "Team Leader",
        description:
          "Led a team pitching sustainability solutions in the Ateneo Challenge for Transformational Sustainability.",
      },
      {
        placement: "2x Winner",
        title: "Bounty Winner, Ship or Be Shipped 2025",
        org: "24-hour hackathon",
        date: "Dec 2025",
        dateTime: "2025-12",
        role: "Solo Developer",
        description:
          "Built a production-ready React widget for Ripe, winning two separate bounty prizes while competing solo against 4-person teams.",
      },
    ],
  },
  {
    id: "international",
    title: "International competitions",
    subtitle: "Robotics and tech competitions, in the Philippines and abroad.",
    items: [
      {
        placement: "7th Place",
        title: "FIRST LEGO League Open European Championship",
        date: "May 2024",
        dateTime: "2024-05",
        location: "Norway",
        role: "Lead Developer",
        description:
          "EdTech solution featuring AI chord detection (90%+ accuracy), computer vision karaoke, and a personalized exercise generator. Reduced learning time by 40%.",
        featured: true,
      },
      {
        placement: "1st Place",
        title: "FIRST LEGO League Philippines 2024",
        date: "Feb 2024",
        dateTime: "2024-02",
        role: "National Champion",
        description:
          "B2C educational website with MongoDB dashboards and GSAP animations, achieving a 35% increase in user engagement.",
        featured: true,
      },
      {
        placement: "5th Place",
        title: "Innovation Project, FIRST LEGO League Philippines 2025",
        date: "Feb 2025",
        dateTime: "2025-02",
        role: "Software Architect",
        description:
          "BlueHaven: IoT sensor network integrated with Python/Tkinter dashboard and OpenAI analytics for monitoring marine ecosystems.",
      },
      {
        placement: "Top 25-80",
        title: "Hack Club Arcade Showcase",
        date: "Aug 2024",
        dateTime: "2024-08",
        role: "Out of 2,000 entrants",
        description:
          "A peer-judged online showcase of projects by teen developers.",
      },
    ],
  },
  {
    id: "academic",
    title: "Academic honors",
    subtitle: "A grade average of 3.61 out of 4.00 at Ateneo, plus 2x Dean's Lister.",
    items: [
      {
        placement: "Director's List",
        title: "Ateneo de Manila University",
        date: "Mar 2025",
        dateTime: "2025-03",
        description:
          "Given to the top 150 Ateneo College Entrance Test takers, weighing academics, leadership, and character.",
      },
      {
        placement: "Archer Achiever",
        title: "De La Salle University",
        date: "May 2025",
        dateTime: "2025-05",
        description:
          "Top 100 in the De La Salle University College Admission Test.",
      },
    ],
  },
];

/** Competition results (everything but academic honors), shown on the experience timeline. */
export const competitionResults = achievementGroups.filter((g) => g.id !== "academic").flatMap((g) => g.items);
export const academicHonors = achievementGroups.find((g) => g.id === "academic")?.items ?? [];

export const featuredAchievements = achievementGroups
  .flatMap((g) => g.items)
  .filter((a) => a.featured);

/** Wins to lead with on the home page and the résumé preview. BPI DataWave first. */
const HEADLINE = [
  "Finalist, BPI DataWave 2026",
  "National Semifinalist, L'Oréal Brandstorm 2026",
  "International Semifinalist, Case Consilium 2026",
];
const allWins = achievementGroups.flatMap((g) => g.items);
export const headlineWins = HEADLINE.map((title) => {
  const win = allWins.find((a) => a.title === title);
  if (!win) throw new Error(`Headline win "${title}" is not in achievementGroups`);
  return win;
});
/** Every win, headline ones first. */
export const winsInOrder = [...headlineWins, ...allWins.filter((a) => !HEADLINE.includes(a.title))];

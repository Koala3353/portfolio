export type SkillGroup = { title: string; items: string[] };
export type EducationItem = {
  school: string;
  program: string;
  period: string;
  highlight?: string;
  details?: string[];
};

export const aboutIntro =
  "I fix the systems businesses run on, usually the ones held together by spreadsheets.";

/** The About story in short titled blocks, so it scans instead of reading as one wall of text. */
export const story: { title: string; body: string }[] = [
  {
    title: "How I started",
    body: "I started at 13, building Discord bots and websites for clients in the US, UK and Singapore. None of them knew I was a kid, so they hired me on my pitch and portfolio alone. By the time I closed the studio in 2026, I'd worked with 30+ clients, several more than once. Along the way I also built a financial model and an n8n outreach pipeline at GoRocky, a German-founded men's health startup, and automated payroll and accounting reports for other businesses.",
  },
  {
    title: "Now",
    body: "I run business systems at Ritual Matcha, which supplies matcha to 500+ cafés in the Philippines. I joined in March 2026 as a sales ops intern and fixed the Google Sheets the company ran on. Then I flagged that they'd start timing out within a year and proposed moving everything to one database. The founders put me in charge, with an intern to lead. It went live in September 2026, about two months later, and now handles 9-figure (PHP) Shopify sales and hundreds of transactions a day. Not one record was lost in the move.",
  },
  {
    title: "School",
    body: "I study Management Engineering at Ateneo de Manila University, an honors program in its business school open only to the top 10% of entrance exam takers. The program combines business management with decision science and data analytics. In practice, that means I learn how a team actually works before I build anything for it. I also use AI coding agents a lot, and I review and test everything they write.",
  },
  {
    title: "Outside work",
    body: "Outside work and class, I compete in hackathons and case competitions, and I've led the team in every case competition I've entered. This year that meant a finalist spot at BPI DataWave, a data competition run by the Bank of the Philippine Islands (Top 5 of 200+ teams), and a national semifinal at L'Oréal Brandstorm in the Philippines (Top 24 of 5,000+ teams). Every result is on my experience timeline, next to the roles.",
  },
];

export const facts: { label: string; value: string }[] = [
  { label: "School", value: "Ateneo de Manila University, Philippines" },
  { label: "Program", value: "BS Management Engineering (honors program)" },
  { label: "Grade average", value: "3.61 out of 4.00" },
  { label: "Honors", value: "Director's List, 2x Dean's Lister" },
  { label: "Open to", value: "Remote roles in business systems, operations and automation" },
  { label: "Based in", value: "Manila, Philippines (UTC+8)" },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Development",
    items: ["SQL (Postgres)", "Google Apps Script", "Python", "React", "n8n", "Shopify", "Next.js", "TypeScript", "JavaScript", "Supabase", "Cloudflare", "HTML/CSS", "Tailwind CSS", "Java", "Swift", "MongoDB", "Git", "Figma"],
  },
  {
    title: "Operations and logic",
    items: ["Process mapping", "Process optimization", "Inventory and purchasing", "Financial modeling", "Market research", "Data analytics"],
  },
  {
    title: "AI workflows",
    items: ["Claude", "Claude Code", "Claude Cowork", "Gemini", "Agentic automation", "MCP tools", "OpenAI GPT-4 integration"],
  },
];

export const education: EducationItem[] = [
  {
    school: "Ateneo de Manila University",
    program: "BS Management Engineering (honors program)",
    period: "2025 - Present",
    highlight: "Grade average 3.61 out of 4.00 · Director's List · 2x Dean's Lister",
  },
  {
    school: "Grace Christian College",
    program: "Senior High School (grades 11 to 12), STEM",
    period: "2023 - 2025",
    highlight: "96.17% GPA, graduated top 4",
    details: [
      "Honors class, graduated top 4 of the batch (Excellent Star, Highest Honors)",
      "Honors class from Grade 5 to 12",
      "Activities: Grace Robotics Team (2023-2025), Herodotus Club President (2024-25), Student Council Cultural Chairman (2024-25), Student Council Recreational Vice Chairman (2024-25), Computer Club Vice President (2023-24), Grace Journal Layout Editor (2023-24)",
    ],
  },
];

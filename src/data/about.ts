export type SkillGroup = { title: string; items: string[] };
export type EducationItem = {
  school: string;
  program: string;
  period: string;
  highlight?: string;
  details?: string[];
};

export const aboutIntro =
  "I study Management Engineering in Manila and work as a business systems consultant. A lot of what I've built started with me noticing something slow and offering to fix it.";

/** The About story in short blocks, each led by one figure. Bodies use RichText markup so they scan. */
export const story: { title: string; figure: string; body: string }[] = [
  {
    title: "How I started",
    figure: "13",
    body: "I was **13** when I started building bots and websites for clients abroad, who had *only my pitch and portfolio* to go on. By the time I closed the studio in 2026 I'd worked with **30+ clients** in the US, UK and Singapore, several more than once.",
  },
  {
    title: "Now",
    figure: "2 months",
    body: "I joined **Ritual Matcha** in March 2026 as a sales ops intern, fixing the Google Sheets it ran on. By July I was __leading the move off them__, onto one database I'd proposed. It took **about two months** and went live in September with every record accounted for. *I'm now their systems consultant.*",
  },
  {
    title: "School",
    figure: "3.61",
    body: "I study **Management Engineering** at Ateneo de Manila University, an honors program open only to the **top 15%** of entrance exam takers. Only *about half of each batch* graduates from it. It mixes business with decision science, and it's why I __learn how a team works before I change anything__. My grade average is **3.61 out of 4.00**.",
  },
  {
    title: "Outside work",
    figure: "Top 5",
    body: "I've __led the team in every case competition__ I've entered. This year we were in the **Top 5 of 200+ teams** at BPI DataWave and the **Top 24 of 5,000+** at L'Oréal Brandstorm in the Philippines. In high school I was a *national robotics champion* and competed in Norway.",
  },
];

export const facts: { label: string; value: string }[] = [
  { label: "School", value: "Ateneo de Manila University, Philippines" },
  { label: "Program", value: "BS Management Engineering (honors program)" },
  { label: "Grade average", value: "3.61 out of 4.00" },
  { label: "Honors", value: "Director's List, 3x Dean's Lister" },
  { label: "Open to", value: "Remote roles in tech consulting, systems operations and business analysis" },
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
    highlight: "Grade average 3.61 out of 4.00 · Director's List · 3x Dean's Lister",
  },
  {
    school: "Grace Christian College",
    program: "Senior High School (grades 11 to 12), STEM",
    period: "2023 - 2025",
    highlight: "96.17% GPA, graduated top 4",
    details: [
      "Honors class, graduated top 4 of the batch (Excellent Star, Highest Honors)",
      "Honors class from Grade 5 to 12",
      "Grade 12 (2024-25): Robotics Team member and leader, Herodotus Club President, Student Council Cultural Chairman",
      "Grade 11 (2023-24): Robotics Team member, Herodotus Club Vice President, Computer Club Vice President, Student Council Recreational Vice Chairman, Grace Journal Layout Editor",
      "Robotics: FIRST LEGO League Philippines in 2024 (1st) and 2025 (5th), and the FIRST LEGO League Open European Championship in Norway (7th)",
    ],
  },
];

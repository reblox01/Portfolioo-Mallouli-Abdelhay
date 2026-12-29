/** Search and cover captions can use names without loading the SVG registry. */
export const TECH_LABELS = {
  nextjs: "Next.js",
  react: "React",
  typescript: "TypeScript",
  javascript: "JavaScript",
  python: "Python",
  html5: "HTML5",
  css: "CSS",
  tailwind: "Tailwind CSS",
  mysql: "MySQL",
  postgresql: "PostgreSQL",
  sqlite: "SQLite",
  githubactions: "GitHub Actions",
  gitflow: "GitFlow",
  figma: "Figma",
  nodejs: "Node.js",
  java: "Java",
  github: "GitHub",
  linkedin: "LinkedIn",
} as const;

export type TechKey = keyof typeof TECH_LABELS;

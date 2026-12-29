import { TECH_LABELS, type TechKey } from "./tech-labels";
import { Coffee, Server } from "lucide-react";
import {
  SiCss,
  SiFigma,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
  FaLinkedin,
} from "@/lib/icons";

/**
 * Central registry of technology icons for Sohail's stack.
 * Simple Icons no longer ships a LinkedIn glyph, so `linkedin` uses
 * `FaLinkedin` from Font Awesome 6. GitFlow is a branching convention,
 * so `gitflow` reuses the Git mark.
 */
export type { TechKey } from "./tech-labels";

export interface TechMeta {
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
  brand: string;
}

export const TECH: Record<TechKey, TechMeta> = {
  nextjs: { label: TECH_LABELS.nextjs, Icon: SiNextdotjs, brand: "#000000" },
  react: { label: TECH_LABELS.react, Icon: SiReact, brand: "#61DAFB" },
  typescript: { label: TECH_LABELS.typescript, Icon: SiTypescript, brand: "#3178C6" },
  javascript: { label: TECH_LABELS.javascript, Icon: SiJavascript, brand: "#F7DF1E" },
  python: { label: TECH_LABELS.python, Icon: SiPython, brand: "#3776AB" },
  html5: { label: TECH_LABELS.html5, Icon: SiHtml5, brand: "#E34F26" },
  css: { label: TECH_LABELS.css, Icon: SiCss, brand: "#663399" },
  tailwind: { label: TECH_LABELS.tailwind, Icon: SiTailwindcss, brand: "#06B6D4" },
  mysql: { label: TECH_LABELS.mysql, Icon: SiMysql, brand: "#4479A1" },
  postgresql: { label: TECH_LABELS.postgresql, Icon: SiPostgresql, brand: "#4169E1" },
  sqlite: { label: TECH_LABELS.sqlite, Icon: SiSqlite, brand: "#003B57" },
  githubactions: { label: TECH_LABELS.githubactions, Icon: SiGithubactions, brand: "#2088FF" },
  gitflow: { label: TECH_LABELS.gitflow, Icon: SiGit, brand: "#F05032" },
  figma: { label: TECH_LABELS.figma, Icon: SiFigma, brand: "#F24E1E" },
  nodejs: { label: TECH_LABELS.nodejs, Icon: Server, brand: "#339933" },
  java: { label: TECH_LABELS.java, Icon: Coffee, brand: "#ed8b00" },
  github: { label: TECH_LABELS.github, Icon: SiGithub, brand: "#181717" },
  linkedin: { label: TECH_LABELS.linkedin, Icon: FaLinkedin, brand: "#0A66C2" },
};

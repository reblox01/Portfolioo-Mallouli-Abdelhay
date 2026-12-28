import {
  Bot, Cable, FileSearch, GitBranch, Plug, RefreshCw, Search,
  ShieldCheck, TestTubes, Workflow,
} from "lucide-react";
import { TECH, type TechMeta } from "@/lib/tech-icons";

// Skill-only marks stay out of the client-side project and Journey bundles.
export const SKILLS = {
  ...TECH,
  owasp: { label: "OWASP", Icon: ShieldCheck, brand: "#176e62" },
  appsec: { label: "Application Security", Icon: FileSearch, brand: "#b3261e" },
  pentest: { label: "Pentesting", Icon: Search, brand: "#734cb3" },
  guardrails: { label: "Agent Guardrails", Icon: ShieldCheck, brand: "#1467a1" },
  mcp: { label: "MCP Connectors", Icon: Plug, brand: "#087f8c" },
  rag: { label: "RAG and Vector Search", Icon: Search, brand: "#734cb3" },
  agents: { label: "AI Agents", Icon: Bot, brand: "#1467a1" },
  orchestration: { label: "Multi-Agent Orchestration", Icon: Workflow, brand: "#176e62" },
  rest: { label: "REST APIs", Icon: Cable, brand: "#087f8c" },
  testing: { label: "Testing and Evals", Icon: TestTubes, brand: "#512bd4" },
  cicd: { label: "CI/CD", Icon: RefreshCw, brand: "#2088ff" },
  git: { label: "Git and GitHub", Icon: GitBranch, brand: "#f05032" },
} satisfies Record<string, TechMeta>;

export interface SkillGroup {
  id: "security" | "ai" | "backend" | "frontend" | "practice";
  items: (keyof typeof SKILLS)[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  { id: "security", items: ["owasp", "appsec", "pentest", "guardrails"] },
  { id: "ai", items: ["agents", "mcp", "rag", "orchestration"] },
  { id: "backend", items: ["nodejs", "python", "java", "postgresql", "rest"] },
  { id: "frontend", items: ["typescript", "react", "nextjs", "tailwind"] },
  { id: "practice", items: ["git", "githubactions", "cicd", "testing"] },
];

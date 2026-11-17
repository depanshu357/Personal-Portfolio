import type { Role } from "@/components/ExperienceTimeline";

export const ROLES: Role[] = [
  {
    period: "2025 — Present",
    title: "Member of Technical Staff",
    company: "Adobe",
    current: true,
    tags: ["TypeScript", "JavaScript", "Web"],
    bullets: [
      "Building software at Adobe — full-stack engineering across the product surface.",
      // TODO: replace with 2–3 specific accomplishments — projects shipped, scale, impact.
    ],
  },
  {
    period: "2021 — 2025",
    title: "B.Tech, Computer Science & Engineering",
    company: "Indian Institute of Technology, Kanpur",
    tags: ["Algorithms", "Compilers", "Systems"],
    bullets: [
      "Coursework spanning compilers (CS335), data structures (CS253, ESO-207), and computer architecture (CS220).",
      "Built course projects, club projects (Programming Club PS2), and contributed to E-Cell's SIP Portal.",
    ],
  },
];

export const SKILLS = [
  {
    icon: "code",
    title: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "Go", "C/C++"],
  },
  {
    icon: "deployed_code",
    title: "Tools & Frameworks",
    items: ["React", "Node.js", "Yacc/Lex", "Git", "Linux"],
  },
];

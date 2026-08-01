export interface ProjectEntry {
  title: string;
  description: string;
  engineeringChallenge: string;
  solution: string;
  technologies: string[];
  githubUrl: string;
  demoUrl: string;
  featured?: boolean;
  placeholder?: boolean;
}

export const projectEntries: ProjectEntry[] = [
  {
    title: "Project Nexus",
    description:
      "Engineering portfolio platform focused on embedded systems, RF engineering, and intelligent product storytelling.",
    engineeringChallenge:
      "Translate deep engineering work into a premium, scalable web experience without diluting technical credibility.",
    solution:
      "Built with a composable component architecture, motion-safe reveal patterns, and a consistent design token system.",
    technologies: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion", "Lenis"],
    githubUrl: "https://github.com/Nishan-10-GIT/Project_Nexus",
    demoUrl: "#",
    featured: true,
  },
  {
    title: "Embedded + Edge AI System",
    description: "Placeholder project slot reserved for a verified embedded intelligence case study.",
    engineeringChallenge:
      "[PLACEHOLDER] Replace with verified challenge details from a real project (sensing, latency, deployment, or power budget).",
    solution:
      "[PLACEHOLDER] Replace with verified implementation details including architecture, firmware strategy, and test outcomes.",
    technologies: ["Embedded Systems", "Edge AI", "IoT", "[PLACEHOLDER]"],
    githubUrl: "#",
    demoUrl: "#",
    placeholder: true,
  },
  {
    title: "RF + IoT Monitoring Stack",
    description: "Placeholder project slot reserved for a verified RF communication and monitoring build.",
    engineeringChallenge:
      "[PLACEHOLDER] Replace with verified RF constraints such as range, interference, power efficiency, or reliability.",
    solution:
      "[PLACEHOLDER] Replace with verified design decisions including protocol choices, validation method, and measured results.",
    technologies: ["RF Engineering", "IoT", "PCB Design", "[PLACEHOLDER]"],
    githubUrl: "#",
    demoUrl: "#",
    placeholder: true,
  },
];

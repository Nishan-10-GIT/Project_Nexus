import { AnimatedReveal } from "@/components/effects/animated-reveal";

interface SkillGroup {
  title: string;
  skills: string[];
}

const skillGroups: SkillGroup[] = [
  {
    title: "Embedded Systems",
    skills: ["Firmware Fundamentals", "Microcontroller Integration", "Sensor Interfaces", "Real-Time Thinking"],
  },
  {
    title: "RF Engineering",
    skills: ["RF Fundamentals", "Wireless Link Concepts", "Signal Integrity Awareness", "Range Optimization"],
  },
  {
    title: "PCB Design",
    skills: ["Schematic to Layout Flow", "Component Selection", "Design Rule Awareness", "Prototype Iteration"],
  },
  {
    title: "Power Electronics",
    skills: ["Power Conversion Basics", "Efficiency-Oriented Design", "Thermal Considerations", "System Reliability"],
  },
  {
    title: "IoT",
    skills: ["Connected Device Architecture", "Data Pipeline Thinking", "Edge-to-Cloud Workflow", "Monitoring Concepts"],
  },
  {
    title: "Edge AI",
    skills: ["Inference at the Edge", "Model Deployment Awareness", "Resource-Constrained Optimization", "Applied ML Integration"],
  },
  {
    title: "Programming",
    skills: ["TypeScript", "Python", "C/C++", "Algorithmic Problem Solving"],
  },
  {
    title: "Cloud",
    skills: ["API-Driven Integrations", "Remote Monitoring Concepts", "Service-Oriented Thinking", "[PLACEHOLDER] Add verified stack"],
  },
  {
    title: "Tools",
    skills: ["Git/GitHub", "VS Code", "Simulation and Debug Workflow", "[PLACEHOLDER] Add verified EDA/embedded tools"],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="relative z-10 px-6 py-24 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto w-full max-w-[1200px]">
        <AnimatedReveal as="div" staggerChildren={0.06} className="space-y-10 sm:space-y-12">
          <AnimatedReveal as="header" className="max-w-3xl space-y-4">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.42em] text-secondary/90">SKILLS</p>
            <h2 className="font-heading text-[clamp(2.2rem,3.9vw,4rem)] font-semibold leading-[0.97] tracking-[-0.05em] text-white">
              Engineering Capabilities Across Hardware and Software
            </h2>
            <p className="max-w-2xl text-[1rem] leading-8 text-secondary sm:text-[1.05rem] sm:leading-9">
              Grouped technical strengths aligned to system-level problem solving.
            </p>
          </AnimatedReveal>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {skillGroups.map((group) => (
              <AnimatedReveal key={group.title} as="article" hoverLift className="surface-panel rounded-[1.5rem] p-5 sm:p-6">
                <h3 className="font-heading text-xl font-semibold tracking-[-0.03em] text-white">{group.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {group.skills.map((skill) => (
                    <li key={skill} className="rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-sm text-white/78">
                      {skill}
                    </li>
                  ))}
                </ul>
              </AnimatedReveal>
            ))}
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
}

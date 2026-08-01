import { AnimatedReveal } from "@/components/effects/animated-reveal";

interface ExperienceMilestone {
  category: "Education" | "Research" | "Publications" | "Internships" | "Leadership" | "Certifications" | "Milestones";
  period: string;
  title: string;
  detail: string;
  placeholder?: boolean;
}

const experienceMilestones: ExperienceMilestone[] = [
  {
    category: "Education",
    period: "Current",
    title: "B.E. Electrical and Electronics Engineering",
    detail: "Engineering-focused academic foundation supporting embedded systems, electronics, and applied intelligence.",
  },
  {
    category: "Research",
    period: "In Progress",
    title: "Embedded Systems + Edge Intelligence Exploration",
    detail: "Current mission includes practical experimentation across IoT systems, RF communication, and efficient computation at the edge.",
  },
  {
    category: "Publications",
    period: "[PLACEHOLDER]",
    title: "Publication Record",
    detail: "[PLACEHOLDER] Add verified conference papers, journals, or accepted manuscripts.",
    placeholder: true,
  },
  {
    category: "Internships",
    period: "[PLACEHOLDER]",
    title: "Internship Experience",
    detail: "[PLACEHOLDER] Add verified internship roles, organizations, and outcomes.",
    placeholder: true,
  },
  {
    category: "Leadership",
    period: "[PLACEHOLDER]",
    title: "Engineering Leadership",
    detail: "[PLACEHOLDER] Add verified club, team, or project leadership responsibilities.",
    placeholder: true,
  },
  {
    category: "Certifications",
    period: "[PLACEHOLDER]",
    title: "Professional Certifications",
    detail: "[PLACEHOLDER] Add verified certifications with issuer and completion date.",
    placeholder: true,
  },
  {
    category: "Milestones",
    period: "[PLACEHOLDER]",
    title: "Milestone Timeline",
    detail: "[PLACEHOLDER] Add key engineering milestones and validated project outcomes.",
    placeholder: true,
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="relative z-10 px-6 py-24 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto w-full max-w-[1200px]">
        <AnimatedReveal as="div" staggerChildren={0.07} className="space-y-10 sm:space-y-12">
          <AnimatedReveal as="header" className="max-w-3xl space-y-4">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.42em] text-secondary/90">EXPERIENCE</p>
            <h2 className="font-heading text-[clamp(2.25rem,4vw,4.2rem)] font-semibold leading-[0.97] tracking-[-0.05em] text-white">
              Timeline of Engineering Growth
            </h2>
            <p className="max-w-2xl text-[1rem] leading-8 text-secondary sm:text-[1.05rem] sm:leading-9">
              A structured timeline of learning, research direction, and validated milestones.
            </p>
          </AnimatedReveal>

          <div className="surface-panel rounded-[1.75rem] p-6 sm:p-7 lg:p-8">
            <ol className="relative space-y-6 border-l border-white/10 pl-6 sm:pl-7">
              {experienceMilestones.map((item) => (
                <li key={`${item.category}-${item.title}`} className="relative">
                  <AnimatedReveal as="div" className="relative">
                    <span
                      className="absolute -left-[2.06rem] top-1.5 h-3 w-3 rounded-full border border-white/25 bg-crimson"
                      aria-hidden="true"
                    />

                    <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-mono text-[0.64rem] uppercase tracking-[0.34em] text-secondary/85">{item.category}</p>
                        <span className="text-[0.68rem] uppercase tracking-[0.22em] text-white/55">{item.period}</span>
                        {item.placeholder ? (
                          <span className="rounded-full border border-white/12 bg-white/5 px-2 py-1 font-mono text-[0.57rem] uppercase tracking-[0.28em] text-secondary/90">
                            Placeholder
                          </span>
                        ) : null}
                      </div>
                      <h3 className="mt-3 font-heading text-xl font-semibold tracking-[-0.03em] text-white">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-white/78">{item.detail}</p>
                    </article>
                  </AnimatedReveal>
                </li>
              ))}
            </ol>
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
}

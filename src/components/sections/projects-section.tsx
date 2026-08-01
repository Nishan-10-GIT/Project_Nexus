import { AnimatedReveal } from "@/components/effects/animated-reveal";
import { ProjectCard } from "@/components/cards/project-card";
import { projectEntries } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section id="projects" className="relative z-10 px-6 py-24 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto w-full max-w-[1200px]">
        <AnimatedReveal as="div" staggerChildren={0.08} className="space-y-10 sm:space-y-12">
          <AnimatedReveal as="header" className="max-w-3xl space-y-4">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.42em] text-secondary/90">PROJECTS</p>
            <h2 className="max-w-3xl font-heading text-[clamp(2.3rem,4.2vw,4.4rem)] font-semibold leading-[0.96] tracking-[-0.05em] text-white">
              Systems Engineered for Real-World Constraints
            </h2>
            <p className="max-w-2xl text-[1rem] leading-8 text-secondary sm:text-[1.05rem] sm:leading-9">
              Selected builds and case studies spanning embedded intelligence, RF communication, and product-grade
              software architecture.
            </p>
          </AnimatedReveal>

          <div className="grid gap-6 lg:grid-cols-2 lg:gap-7">
            {projectEntries.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
}

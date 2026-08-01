import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedReveal } from "@/components/effects/animated-reveal";
import type { ProjectEntry } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectEntry;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <AnimatedReveal
      as="article"
      hoverLift
      className={cn(
        "surface-panel rounded-[1.75rem] p-6 sm:p-7",
        project.featured &&
          "border-crimson/30 bg-[linear-gradient(180deg,rgba(32,12,14,0.9),rgba(17,17,17,0.72))] shadow-[0_26px_80px_rgba(193,18,31,0.18)]",
      )}
    >
      <div className="flex h-full flex-col gap-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[0.64rem] uppercase tracking-[0.34em] text-secondary/80">Project</span>
            {project.featured ? (
              <span className="rounded-full border border-crimson/35 bg-crimson/15 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.28em] text-white/92">
                Featured
              </span>
            ) : null}
            {project.placeholder ? (
              <span className="rounded-full border border-white/12 bg-white/5 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.28em] text-secondary/90">
                Placeholder
              </span>
            ) : null}
          </div>

          <h3 className="font-heading text-[clamp(1.45rem,2.8vw,2rem)] font-semibold tracking-[-0.04em] text-white">
            {project.title}
          </h3>
          <p className="text-[0.98rem] leading-8 text-white/80">{project.description}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-secondary/80">Engineering Challenge</p>
            <p className="mt-2 text-sm leading-7 text-white/78">{project.engineeringChallenge}</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-secondary/80">Solution</p>
            <p className="mt-2 text-sm leading-7 text-white/78">{project.solution}</p>
          </div>
        </div>

        <div className="space-y-3">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-secondary/80">Technologies</p>
          <div className="flex flex-wrap gap-2.5">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[0.78rem] text-white/82"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-auto flex flex-wrap gap-3 pt-1">
          <a
            href={project.githubUrl}
            target={project.githubUrl.startsWith("http") ? "_blank" : undefined}
            rel={project.githubUrl.startsWith("http") ? "noreferrer" : undefined}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-sm text-white/88 transition-colors duration-300 hover:border-crimson/40 hover:bg-crimson/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label={`Open ${project.title} GitHub repository`}
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            GitHub
          </a>

          <a
            href={project.demoUrl}
            target={project.demoUrl.startsWith("http") ? "_blank" : undefined}
            rel={project.demoUrl.startsWith("http") ? "noreferrer" : undefined}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-crimson px-4 py-2 text-sm font-medium text-white transition-colors duration-300 hover:bg-crimson-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label={`Open ${project.title} live demo`}
          >
            Demo
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </AnimatedReveal>
  );
}

import { AnimatedReveal } from "@/components/effects/animated-reveal";

interface PublicationCard {
  title: string;
  venue: string;
  summary: string;
  status: string;
  placeholder?: boolean;
}

const publicationCards: PublicationCard[] = [
  {
    title: "[PLACEHOLDER] Conference Paper Title",
    venue: "[PLACEHOLDER] Conference / Journal",
    summary: "[PLACEHOLDER] Add verified abstract summary, contribution, and evaluation highlights.",
    status: "Planned",
    placeholder: true,
  },
  {
    title: "[PLACEHOLDER] Applied Embedded Research Study",
    venue: "[PLACEHOLDER] Publication Venue",
    summary: "[PLACEHOLDER] Add verified research details around embedded systems, RF, IoT, or edge intelligence.",
    status: "In Progress",
    placeholder: true,
  },
];

export function ResearchSection() {
  return (
    <section id="research" className="relative z-10 px-6 py-24 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto w-full max-w-[1200px]">
        <AnimatedReveal as="div" staggerChildren={0.07} className="space-y-10 sm:space-y-12">
          <AnimatedReveal as="header" className="max-w-4xl space-y-4">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.42em] text-secondary/90">RESEARCH</p>
            <h2 className="font-heading text-[clamp(2.2rem,4vw,4rem)] font-semibold leading-[0.96] tracking-[-0.05em] text-white">
              Research Direction, Publications, and Future Work
            </h2>
            <p className="max-w-3xl text-[1rem] leading-8 text-secondary sm:text-[1.05rem] sm:leading-9">
              Focused on practical research that bridges electronics, embedded intelligence, and scalable engineering systems.
            </p>
          </AnimatedReveal>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
            <AnimatedReveal as="article" hoverLift className="surface-panel rounded-[1.75rem] p-6 sm:p-7">
              <h3 className="font-heading text-2xl font-semibold tracking-[-0.03em] text-white">Current Research</h3>
              <p className="mt-3 text-sm leading-7 text-white/80">
                Active focus areas include embedded systems architecture, RF-enabled communication pathways, and edge-side
                intelligence for practical engineering use cases.
              </p>
              <p className="mt-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-sm leading-7 text-white/72">
                Future work: validated benchmarking, reproducible documentation, and publishable engineering outcomes from
                real-world prototypes.
              </p>
            </AnimatedReveal>

            <AnimatedReveal as="article" hoverLift className="surface-panel rounded-[1.75rem] p-6 sm:p-7">
              <h3 className="font-heading text-2xl font-semibold tracking-[-0.03em] text-white">Research Summary</h3>
              <p className="mt-3 text-sm leading-7 text-white/78">
                This section is structured for conference papers, technical notes, and experimental studies as verified work
                is finalized.
              </p>
            </AnimatedReveal>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {publicationCards.map((publication) => (
              <AnimatedReveal key={publication.title} as="article" hoverLift className="surface-panel rounded-[1.5rem] p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.32em] text-secondary/85">Publication</p>
                  <span className="rounded-full border border-white/12 bg-white/5 px-2 py-1 text-[0.64rem] uppercase tracking-[0.2em] text-white/65">
                    {publication.status}
                  </span>
                  {publication.placeholder ? (
                    <span className="rounded-full border border-white/12 bg-white/5 px-2 py-1 font-mono text-[0.57rem] uppercase tracking-[0.26em] text-secondary/90">
                      Placeholder
                    </span>
                  ) : null}
                </div>
                <h4 className="mt-3 font-heading text-xl font-semibold tracking-[-0.03em] text-white">{publication.title}</h4>
                <p className="mt-2 text-sm text-white/62">{publication.venue}</p>
                <p className="mt-3 text-sm leading-7 text-white/77">{publication.summary}</p>
              </AnimatedReveal>
            ))}
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
}

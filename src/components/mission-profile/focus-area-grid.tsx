import { AnimatedReveal } from "@/components/effects/animated-reveal";

const focusAreas = [
  "Embedded Systems",
  "RF Engineering",
  "PCB Design",
  "IoT Systems",
  "Power Electronics",
  "Edge AI",
];

export function FocusAreaGrid() {
  return (
    <AnimatedReveal
      as="article"
      hoverLift
      className="surface-panel rounded-[1.75rem] p-6 sm:p-7"
    >
      <div className="space-y-4">
        <div className="space-y-1">
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.34em] text-secondary/80">Focus Areas</p>
          <p className="text-[0.95rem] leading-7 text-white/72">
            Core fields shaping the work, research, and systems perspective.
          </p>
        </div>

          <AnimatedReveal as="div" staggerChildren={0.06} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {focusAreas.map((area) => (
              <AnimatedReveal
                as="div"
              key={area}
                hoverLift
                hoverLiftAmount={4}
              className="rounded-2xl border border-white/8 bg-white/[0.025] px-4 py-4 text-sm text-white/84 transition-all duration-300 hover:border-crimson/35 hover:bg-crimson/6 hover:shadow-[0_0_24px_rgba(193,18,31,0.12)]"
            >
              {area}
              </AnimatedReveal>
          ))}
          </AnimatedReveal>
      </div>
      </AnimatedReveal>
  );
}
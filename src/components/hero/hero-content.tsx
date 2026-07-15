import { AnimatedReveal } from "@/components/effects/animated-reveal";

export function HeroContent() {
  return (
    <div className="flex max-w-4xl flex-col items-center gap-6 sm:gap-7">
      <AnimatedReveal
        as="p"
        className="font-mono text-[0.7rem] uppercase tracking-[0.42em] text-secondary/90 sm:text-[0.75rem]"
      >
        PROJECT NEXUS
      </AnimatedReveal>

      <AnimatedReveal
        as="h1"
        className="max-w-4xl font-heading text-[clamp(3.25rem,7vw,6.75rem)] font-semibold leading-[0.92] tracking-[-0.05em] text-white"
      >
        Engineering Intelligent Systems
      </AnimatedReveal>

      <AnimatedReveal
        as="p"
        className="max-w-3xl text-[clamp(1.05rem,2vw,1.25rem)] leading-8 text-secondary sm:leading-9"
      >
        Where Electronics, Embedded Systems, RF Engineering and AI Converge.
      </AnimatedReveal>

      <AnimatedReveal as="p" className="max-w-3xl text-[0.98rem] leading-8 text-white/72 sm:text-[1.05rem] sm:leading-9">
        Nishanth is an Electrical and Electronics Engineering student focused on building systems that feel precise,
        useful and engineered with intent. His work sits at the intersection of Embedded Systems, RF Engineering, IoT,
        PCB Design, Power Electronics and Edge AI, where curiosity is translated into practical implementation.
      </AnimatedReveal>
    </div>
  );
}
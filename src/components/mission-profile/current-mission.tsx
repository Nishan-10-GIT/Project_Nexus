import { AnimatedReveal } from "@/components/effects/animated-reveal";

interface CurrentMissionProps {
  title: string;
  body: string;
}

export function CurrentMission({ title, body }: CurrentMissionProps) {
  return (
    <AnimatedReveal
      as="article"
      hoverLift
      className="surface-panel rounded-[1.75rem] p-6 sm:p-7"
    >
      <div className="space-y-4">
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.34em] text-secondary/80">{title}</p>
        <p className="max-w-2xl text-[1rem] leading-8 text-white/82 sm:text-[1.02rem] sm:leading-9">{body}</p>
      </div>
    </AnimatedReveal>
  );
}
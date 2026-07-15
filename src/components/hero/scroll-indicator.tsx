import { ChevronDown } from "lucide-react";
import { AnimatedReveal } from "@/components/effects/animated-reveal";

export function ScrollIndicator() {
  return (
    <AnimatedReveal
      as="div"
      animate={{ opacity: [0.45, 1, 0.45], y: [0, 4, 0] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.35 }}
      className="absolute bottom-0 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 pb-4 text-center sm:pb-2"
    >
      <span className="font-mono text-[0.68rem] uppercase tracking-[0.34em] text-secondary/85">Continue Mission</span>
      <ChevronDown className="h-4 w-4 text-white/70" aria-hidden="true" />
    </AnimatedReveal>
  );
}
import { ArrowDownRight } from "lucide-react";
import { AnimatedReveal } from "@/components/effects/animated-reveal";
import { cn } from "@/lib/utils";

const primaryButtonClassName =
  "group inline-flex items-center justify-center rounded-full bg-crimson px-6 py-3.5 text-sm font-medium text-white shadow-[0_16px_36px_rgba(193,18,31,0.22)] transition-all duration-300 hover:bg-crimson-hover hover:shadow-[0_18px_42px_rgba(193,18,31,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-7";

const secondaryButtonClassName =
  "inline-flex items-center justify-center rounded-full border border-border bg-transparent px-6 py-3.5 text-sm font-medium text-foreground transition-all duration-300 hover:border-crimson/40 hover:bg-crimson/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-7";

export function HeroActions() {
  return (
    <AnimatedReveal as="div" className="mt-2 flex flex-col items-center gap-3 sm:mt-3 sm:flex-row sm:gap-4">
      <a href="#missions" className={primaryButtonClassName}>
        Explore Missions
        <ArrowDownRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
      </a>

      <a href="#resume" className={cn(secondaryButtonClassName)}>
        Download Resume
      </a>
    </AnimatedReveal>
  );
}
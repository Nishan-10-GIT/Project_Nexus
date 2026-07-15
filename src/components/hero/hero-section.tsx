import { AnimatedReveal } from "@/components/effects/animated-reveal";
import { HeroActions } from "@/components/hero/hero-actions";
import { HeroContent } from "@/components/hero/hero-content";
import { ScrollIndicator } from "@/components/hero/scroll-indicator";

export function HeroSection() {
  return (
    <main id="home" className="relative z-10 flex min-h-screen items-center justify-center px-6 py-28 sm:px-8 lg:px-10">
      <AnimatedReveal
        as="section"
        staggerChildren={0.09}
        delayChildren={0.05}
        className="relative flex w-full max-w-[900px] flex-col items-center justify-center text-center"
      >
        <HeroContent />
        <HeroActions />
        <ScrollIndicator />
      </AnimatedReveal>
    </main>
  );
}
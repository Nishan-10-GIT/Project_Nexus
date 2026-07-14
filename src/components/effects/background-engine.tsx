"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AnimatedGradient } from "@/components/effects/animated-gradient";
import { CrimsonGlow } from "@/components/effects/crimson-glow";
import { EngineeringGrid } from "@/components/effects/engineering-grid";
import { FloatingParticles } from "@/components/effects/floating-particles";
import { NoiseTexture } from "@/components/effects/noise-texture";

export function BackgroundEngine() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <AnimatedGradient shouldReduceMotion={shouldReduceMotion} />
      <CrimsonGlow shouldReduceMotion={shouldReduceMotion} />
      <EngineeringGrid />
      <FloatingParticles shouldReduceMotion={shouldReduceMotion} />
      <NoiseTexture />
      <motion.div
        className="absolute inset-0"
        animate={shouldReduceMotion ? undefined : { opacity: [0.7, 0.82, 0.7] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
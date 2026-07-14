"use client";

import { motion } from "framer-motion";

interface CrimsonGlowProps {
  shouldReduceMotion: boolean | null;
}

export function CrimsonGlow({ shouldReduceMotion }: CrimsonGlowProps) {
  return (
    <motion.div
      className="absolute left-1/2 top-[-10rem] h-[34rem] w-[34rem] -translate-x-1/2 rounded-full blur-3xl"
      style={{
        background:
          "radial-gradient(circle, rgba(225, 54, 70, 0.28) 0%, rgba(193, 18, 31, 0.12) 28%, rgba(8, 8, 8, 0) 72%)",
      }}
      animate={shouldReduceMotion ? undefined : { opacity: [0.45, 0.8, 0.45], scale: [0.96, 1.05, 0.96] }}
      transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}
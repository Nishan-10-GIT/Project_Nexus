"use client";

import { motion } from "framer-motion";

interface AnimatedGradientProps {
  shouldReduceMotion: boolean | null;
}

export function AnimatedGradient({ shouldReduceMotion }: AnimatedGradientProps) {
  return (
    <motion.div
      className="absolute inset-0 opacity-80"
      style={{
        backgroundImage: [
          "radial-gradient(circle at 20% 20%, rgba(193, 18, 31, 0.16) 0%, rgba(193, 18, 31, 0.08) 18%, rgba(8, 8, 8, 0) 44%)",
          "radial-gradient(circle at 80% 10%, rgba(225, 54, 70, 0.12) 0%, rgba(225, 54, 70, 0.05) 22%, rgba(8, 8, 8, 0) 48%)",
          "linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 35%, rgba(8, 8, 8, 0) 100%)",
        ].join(", "),
        backgroundSize: "140% 140%, 140% 140%, 100% 100%",
        backgroundPosition: "0% 50%, 100% 0%, center",
      }}
      animate={
        shouldReduceMotion
          ? undefined
          : {
              backgroundPosition: ["0% 50%, 100% 0%, center", "100% 50%, 0% 100%, center", "0% 50%, 100% 0%, center"],
              scale: [1, 1.03, 1],
            }
      }
      transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}
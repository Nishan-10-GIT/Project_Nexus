"use client";

import { motion } from "framer-motion";

interface FloatingParticlesProps {
  shouldReduceMotion: boolean | null;
}

const particles = [
  { top: "16%", left: "18%", size: 2, duration: 12, delay: 0 },
  { top: "28%", left: "76%", size: 1.5, duration: 14, delay: 1.8 },
  { top: "58%", left: "12%", size: 2.25, duration: 16, delay: 0.9 },
  { top: "68%", left: "84%", size: 1.75, duration: 18, delay: 2.4 },
  { top: "42%", left: "52%", size: 1.5, duration: 15, delay: 1.2 },
  { top: "82%", left: "32%", size: 2, duration: 17, delay: 2.1 },
];

export function FloatingParticles({ shouldReduceMotion }: FloatingParticlesProps) {
  if (shouldReduceMotion) {
    return null;
  }

  return (
    <div className="absolute inset-0">
      {particles.map((particle) => (
        <motion.span
          key={`${particle.top}-${particle.left}`}
          className="absolute rounded-full bg-[rgba(225,54,70,0.45)] shadow-crimson-soft"
          style={{
            top: particle.top,
            left: particle.left,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
          }}
          animate={{ opacity: [0.1, 0.55, 0.1], y: [0, -14, 0], x: [0, 6, 0] }}
          transition={{ duration: particle.duration, delay: particle.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
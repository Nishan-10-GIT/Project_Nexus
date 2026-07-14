"use client";

import type { ReactNode } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { SmoothScrollProvider } from "@/components/layout/smooth-scroll-provider";

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </LazyMotion>
    </MotionConfig>
  );
}
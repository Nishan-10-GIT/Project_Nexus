"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function useHydratedMotion() {
  const [hasHydrated, setHasHydrated] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  return {
    hasHydrated,
    shouldReduceMotion: shouldReduceMotion ?? false,
  };
}
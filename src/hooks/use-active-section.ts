"use client";

import { useEffect, useState } from "react";

const sectionIds = [
  "home",
  "mission-profile",
  "projects",
  "experience",
  "skills",
  "research",
  "achievements",
  "contact",
] as const;

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");

    if (hash && sectionIds.includes(hash as (typeof sectionIds)[number])) {
      setActiveSection(hash);
    }

    const sectionElements = sectionIds
      .map((sectionId) => document.getElementById(sectionId))
      .filter((element): element is HTMLElement => Boolean(element));

    if (sectionElements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);

        if (visibleEntry?.target.id) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0,
      },
    );

    sectionElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return activeSection;
}
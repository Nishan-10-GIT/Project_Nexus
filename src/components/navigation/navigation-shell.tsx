"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { ResumeButton } from "@/components/buttons/resume-button";
import { navigationLinks } from "@/data/navigation";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

export function NavigationShell() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hasHydrated, setHasHydrated] = useState(false);
  const activeSection = useActiveSection();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onEscape);

    return () => window.removeEventListener("keydown", onEscape);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
      return;
    }

    document.body.style.overflow = "";
  }, [isMobileMenuOpen]);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  const shellClassName = useMemo(
    () =>
      cn(
        "pointer-events-auto mx-auto mt-4 w-[calc(100%-1.5rem)] max-w-7xl border border-white/10 px-4 py-3 text-foreground shadow-[0_18px_60px_rgba(0,0,0,0.34)] transition-all duration-300 md:w-[calc(100%-2.5rem)] md:px-5",
        isScrolled ? "bg-[rgba(10,10,10,0.72)] backdrop-blur-2xl" : "bg-[rgba(10,10,10,0.28)] backdrop-blur-md",
      ),
    [isScrolled],
  );

  return (
    <m.header
      initial={false}
      animate={hasHydrated && !shouldReduceMotion ? { opacity: 1, y: 0, filter: "blur(0px)" } : false}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{
        opacity: 0,
        transform: "translateY(-12px)",
        filter: "blur(10px)",
      }}
      className="fixed left-0 right-0 top-0 z-50 px-3 pt-3 sm:px-4"
    >
      <div className={shellClassName}>
        <div className="flex items-center justify-between gap-4">
          <a href="#home" className="flex flex-col items-start gap-0.5 text-left focus-visible:outline-none">
            <span className="font-heading text-[0.92rem] font-semibold uppercase tracking-[0.28em] text-white/95">
              Nishanth
            </span>
            <span className="text-[0.64rem] uppercase tracking-[0.34em] text-secondary/90 sm:text-[0.67rem]">
              Engineering Operating System
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {navigationLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");

              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group relative rounded-full px-3 py-2 text-sm font-medium transition-colors duration-300 focus-visible:outline-none",
                    isActive ? "text-white" : "text-white/70 hover:text-white",
                  )}
                >
                  <span>{link.label}</span>
                  <span
                    className={cn(
                      "absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 rounded-full bg-crimson transition-transform duration-300 ease-out group-hover:scale-x-100",
                      isActive && "scale-x-100",
                    )}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <ResumeButton />
            </div>

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/90 transition-colors duration-300 hover:border-crimson/40 hover:bg-crimson/10 lg:hidden"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-panel"
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setIsMobileMenuOpen((current) => !current)}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen ? (
            <m.div
              id="mobile-navigation-panel"
              initial={{ opacity: 0, y: -8, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8, filter: "blur(10px)" }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="mt-3 rounded-[1.5rem] border border-white/10 bg-[rgba(10,10,10,0.82)] p-3 shadow-[0_24px_70px_rgba(0,0,0,0.4)] backdrop-blur-2xl lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {navigationLinks.map((link) => {
                  const isActive = activeSection === link.href.replace("#", "");

                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        "flex items-center justify-between rounded-2xl px-4 py-3 text-sm transition-colors duration-300",
                        isActive ? "bg-white/6 text-white" : "text-white/75 hover:bg-white/5 hover:text-white",
                      )}
                    >
                      <span>{link.label}</span>
                      <span className={cn("h-1.5 w-1.5 rounded-full bg-crimson transition-opacity", isActive ? "opacity-100" : "opacity-0")} />
                    </a>
                  );
                })}

                <div className="mt-2 px-1 pb-1 pt-2 md:hidden">
                  <ResumeButton className="w-full justify-center" />
                </div>
              </div>
            </m.div>
          ) : null}
        </AnimatePresence>
      </div>
    </m.header>
  );
}
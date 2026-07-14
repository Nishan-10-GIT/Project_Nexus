import type { ReactNode } from "react";
import { BackgroundEngine } from "@/components/effects/background-engine";

interface SiteShellProps {
  children: ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <BackgroundEngine />
      <div className="relative z-10 flex min-h-screen flex-col">{children}</div>
    </div>
  );
}
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type PanelCardProps = HTMLAttributes<HTMLDivElement>;

export function PanelCard({ className, ...props }: PanelCardProps) {
  return <div className={cn("surface-panel surface-panel-elevated", className)} {...props} />;
}
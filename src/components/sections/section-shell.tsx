import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type SectionShellProps = HTMLAttributes<HTMLElement>;

export function SectionShell({ className, ...props }: SectionShellProps) {
  return <section className={cn("section-shell", className)} {...props} />;
}
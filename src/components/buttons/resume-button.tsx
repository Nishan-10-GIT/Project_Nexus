import { ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface ResumeButtonProps {
  className?: string;
}

export function ResumeButton({ className }: ResumeButtonProps) {
  return (
    <a
      href="#resume"
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-transparent px-4 py-2 text-sm font-medium text-foreground/90 transition-all duration-300 hover:border-crimson/40 hover:bg-crimson hover:text-white hover:shadow-[0_0_28px_rgba(193,18,31,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
    >
      <span>Download Resume</span>
      <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
    </a>
  );
}
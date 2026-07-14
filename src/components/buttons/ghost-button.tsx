import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type GhostButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export function GhostButton({ className, type = "button", ...props }: GhostButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center rounded-full border border-border bg-transparent px-4 py-2 text-sm font-medium text-foreground transition-colors duration-300 hover:border-crimson/40 hover:bg-crimson/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
      {...props}
    />
  );
}
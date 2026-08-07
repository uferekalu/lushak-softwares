import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "eyebrow" | "tag" | "overlay";

const variantClasses: Record<BadgeVariant, string> = {
  eyebrow:
    "px-5 py-2 bg-brand-50 dark:bg-brand-500/20 backdrop-blur-sm text-brand-700 dark:text-brand-300 uppercase tracking-wide text-sm font-medium",
  tag: "px-3 py-1 bg-surface-muted text-content-muted text-xs font-medium",
  overlay: "px-4 py-2 bg-black/60 backdrop-blur-md text-white text-sm font-medium",
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export default function Badge({ variant = "tag", className, children, ...props }: BadgeProps) {
  return (
    <span className={cn("inline-block rounded-full", variantClasses[variant], className)} {...props}>
      {children}
    </span>
  );
}

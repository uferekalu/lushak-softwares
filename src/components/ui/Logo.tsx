import { cn } from "@/lib/utils";

type LogoSize = "sm" | "md" | "lg";

const sizeClasses: Record<LogoSize, string> = {
  sm: "w-8 h-8 rounded-lg text-sm",
  md: "w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-xl text-base sm:text-lg md:text-xl",
  lg: "w-14 h-14 rounded-2xl text-2xl",
};

interface LogoProps {
  size?: LogoSize;
  className?: string;
}

/**
 * The "LS" brand mark — same identity as the generated favicon
 * (src/app/icon.tsx), rebuilt as a real component so it can sit inline
 * next to the wordmark in the Navbar and Footer. Intentionally fixed
 * (not theme-reactive) — a brand mark, like the favicon, stays
 * consistent regardless of site theme.
 */
export default function Logo({ size = "md", className }: LogoProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex flex-shrink-0 items-center justify-center bg-gradient-to-br from-brand-500 to-brand-700 text-white font-extrabold tracking-tight shadow-md ring-1 ring-black/5 select-none",
        sizeClasses[size],
        className
      )}
    >
      LS
    </span>
  );
}

import { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export default function Input({ error, className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "w-full px-5 py-3.5 border rounded-xl bg-surface-muted/60 text-content focus:outline-none focus:ring-2 transition-all duration-200",
        error
          ? "border-error focus:ring-error/20"
          : "border-border focus:ring-brand-500 focus:border-brand-500",
        className
      )}
      {...props}
    />
  );
}

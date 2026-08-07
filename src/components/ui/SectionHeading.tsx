"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
  /** Use "dark" when the heading sits on a `Section tone="dark"` background. */
  tone?: "light" | "dark";
  className?: string;
}

/** The eyebrow + h2 + subtitle pattern repeated at the top of nearly every section. */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "light",
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={cn("mb-12 md:mb-16", align === "center" && "text-center mx-auto", className)}
    >
      {eyebrow && (
        <span
          className={cn(
            "inline-block mb-4 px-4 py-1.5 rounded-full text-sm font-medium tracking-wide uppercase",
            tone === "dark" ? "bg-brand-500/20 text-brand-300" : "bg-brand-50 text-brand-700"
          )}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "text-4xl md:text-5xl lg:text-6xl font-bold mb-4",
          tone === "dark" ? "text-surface-dark-foreground" : "text-content"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-lg md:text-xl max-w-3xl",
            align === "center" && "mx-auto",
            tone === "dark" ? "text-ink-300" : "text-content-muted"
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

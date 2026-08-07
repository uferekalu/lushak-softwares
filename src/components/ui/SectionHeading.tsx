"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
  className?: string;
}

/**
 * The eyebrow + h2 + subtitle pattern repeated at the top of nearly every
 * section. Fully theme-reactive (content/content-muted tokens) — every
 * Section this sits in is theme-reactive too, so there's no "dark" variant.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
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
        <span className="inline-block mb-4 px-4 py-1.5 rounded-full text-sm font-medium tracking-wide uppercase bg-brand-50 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300">
          {eyebrow}
        </span>
      )}
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-content">{title}</h2>
      {subtitle && (
        <p className={cn("text-lg md:text-xl max-w-3xl text-content-muted", align === "center" && "mx-auto")}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

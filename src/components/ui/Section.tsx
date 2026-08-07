"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";
import Container from "./Container";
import { cn } from "@/lib/utils";

type SectionTone = "light" | "muted" | "dark";
type SectionSize = "md" | "lg";

const toneClasses: Record<SectionTone, string> = {
  // "light"/"muted" are theme-reactive (flip with the dark-mode toggle).
  light: "bg-surface text-content",
  muted: "bg-surface-muted text-content",
  // "dark" is a fixed decorative tone (hero/CTA bands) — unaffected by the toggle.
  dark: "bg-surface-dark text-surface-dark-foreground",
};

const sizeClasses: Record<SectionSize, string> = {
  md: "py-16 md:py-20",
  lg: "py-20 md:py-28",
};

interface SectionProps extends Omit<HTMLMotionProps<"section">, "ref" | "children"> {
  tone?: SectionTone;
  size?: SectionSize;
  children?: ReactNode;
  /** Wrap children in the standard `Container`. Set false to control width yourself. */
  container?: boolean;
  /** Fade the section in on scroll-into-view. Set false for hero/above-the-fold sections. */
  animate?: boolean;
}

/**
 * Standard page-section wrapper: tone (background/text), vertical rhythm,
 * container width and scroll-in animation, all driven by design tokens.
 * Replaces one-off `<section className="py-16 bg-gray-100">`-style blocks.
 */
export default function Section({
  tone = "light",
  size = "md",
  container = true,
  animate = true,
  className,
  children,
  ...props
}: SectionProps) {
  const content = container ? <Container>{children}</Container> : children;

  const motionProps = animate
    ? {
        initial: { opacity: 0 },
        whileInView: { opacity: 1 },
        viewport: { once: true },
        transition: { duration: 0.8 },
      }
    : {};

  return (
    <motion.section
      className={cn(toneClasses[tone], sizeClasses[size], className)}
      {...motionProps}
      {...props}
    >
      {content}
    </motion.section>
  );
}

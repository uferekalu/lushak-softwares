"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const MotionLink = motion.create(Link);

type ButtonVariant = "primary" | "inverse" | "outline" | "secondary";
type ButtonSize = "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-brand-600 hover:bg-brand-700 text-white",
  // For use on the fixed-dark decorative bands only (hero/CTA sections).
  inverse: "bg-white hover:bg-ink-50 text-brand-700",
  outline: "bg-transparent border-2 border-white/30 text-white hover:bg-white/10",
  // For secondary actions on theme-reactive (light/dark-mode) surfaces.
  secondary: "bg-surface-muted hover:bg-border text-content border border-border",
};

const sizeClasses: Record<ButtonSize, string> = {
  md: "px-8 py-4 text-lg",
  lg: "px-8 sm:px-10 py-4 sm:py-5 text-lg sm:text-xl",
};

const base =
  "inline-flex items-center justify-center gap-3 rounded-full font-bold shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100";

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

interface ButtonAsLink extends CommonProps {
  href: string;
  target?: string;
}

// framer-motion redefines onDrag*/onAnimation* with its own (incompatible)
// event signatures, so they must be excluded from the native attributes here.
type NativeButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  | "className"
  | "children"
  | "onDrag"
  | "onDragStart"
  | "onDragEnd"
  | "onAnimationStart"
  | "onAnimationEnd"
  | "onAnimationIteration"
>;

interface ButtonAsButton extends CommonProps, NativeButtonProps {
  href?: undefined;
}

type ButtonProps = ButtonAsLink | ButtonAsButton;

/**
 * The single canonical CTA/button primitive. Renders as a `<Link>` when
 * `href` is passed, otherwise a `<button>`. All variants/sizes are token-driven.
 */
export default function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = cn(base, variantClasses[variant], sizeClasses[size], className);

  if ("href" in props && props.href) {
    const { href, target } = props;
    return (
      <MotionLink
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        className={classes}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        {children}
      </MotionLink>
    );
  }

  const {
    href: _href,
    variant: _variant,
    size: _size,
    className: _className,
    children: _children,
    ...rest
  } = props as ButtonAsButton;
  void _href;
  void _variant;
  void _size;
  void _className;
  void _children;

  return (
    <motion.button
      className={classes}
      whileHover={{ scale: rest.disabled ? 1 : 1.03 }}
      whileTap={{ scale: 0.98 }}
      {...rest}
    >
      {children}
    </motion.button>
  );
}

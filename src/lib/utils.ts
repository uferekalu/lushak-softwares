type ClassValue = string | number | null | boolean | undefined;

/**
 * Joins class names, skipping falsy values. No conflict-resolution
 * (no tailwind-merge dependency) — keep className overrides additive.
 */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}

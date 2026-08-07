"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { THEME_STORAGE_KEY } from "@/lib/theme-script";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

function getSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot() {
  // Matches the pre-hydration DOM (see theme-script.ts) closely enough;
  // useSyncExternalStore reconciles to the real value right after hydration.
  return false;
}

interface ThemeToggleProps {
  className?: string;
}

/** Persisted, flash-free light/dark toggle. Pairs with the inline script in layout.tsx. */
export default function ThemeToggle({ className }: ThemeToggleProps) {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = !isDark;

    root.classList.add("theme-transitioning");
    root.classList.toggle("dark", next);
    localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");

    window.setTimeout(() => root.classList.remove("theme-transitioning"), 250);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "inline-flex items-center justify-center w-10 h-10 rounded-full text-content-muted hover:text-content hover:bg-surface-muted transition-colors duration-200",
        className
      )}
    >
      {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  );
}

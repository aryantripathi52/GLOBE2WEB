"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = resolvedTheme !== "light";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={
        mounted
          ? isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
          : "Toggle color theme"
      }
      className="pressable inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] border border-line bg-surface text-ink hover:border-accent"
    >
      {mounted ? (
        <span className="relative flex h-5 w-5 items-center justify-center">
          <Sun
            className={`absolute h-4 w-4 transition-all duration-300 ${
              isDark
                ? "rotate-0 scale-100 opacity-100"
                : "-rotate-90 scale-50 opacity-0"
            }`}
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <Moon
            className={`absolute h-4 w-4 transition-all duration-300 ${
              isDark
                ? "rotate-90 scale-50 opacity-0"
                : "rotate-0 scale-100 opacity-100"
            }`}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </span>
      ) : (
        <span className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}

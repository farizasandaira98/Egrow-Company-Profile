"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import { useTheme } from "./ThemeProvider";

function SunIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M12 2.5v2.2M12 19.3v2.2M4.7 4.7l1.6 1.6M17.7 17.7l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M21 14.3A8.4 8.4 0 0 1 9.7 3a7 7 0 1 0 11.3 11.3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Ubah mode tampilan"
      onClick={toggleTheme}
      className={cn(
        "group relative inline-flex h-9 w-[68px] items-center rounded-full border border-border bg-surface/70 px-1.5 shadow-[0_6px_24px_rgba(15,23,42,0.08)] backdrop-blur transition-colors",
        "hover:bg-surface focus-visible:outline-none",
        className,
      )}
    >
      <span
        className={cn(
          "absolute left-1.5 top-1/2 h-7 w-7 -translate-y-1/2 rounded-full bg-bg shadow-sm ring-1 ring-border transition-transform duration-300",
          "group-hover:ring-[color:var(--ring)]",
          isDark ? "translate-x-[30px]" : "translate-x-0",
        )}
      />

      <span className="relative z-10 ml-0.5 flex w-full items-center justify-between">
        <SunIcon
          className={cn(
            "h-4 w-4 transition-opacity",
            isDark ? "opacity-40" : "opacity-90",
          )}
        />
        <MoonIcon
          className={cn(
            "h-4 w-4 transition-opacity",
            isDark ? "opacity-90" : "opacity-40",
          )}
        />
      </span>
    </button>
  );
}

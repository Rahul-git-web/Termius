"use client";

import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export interface ThemeToggleProps {
  className?: string;
  size?: "sm" | "md";
}

export function ThemeToggle({ className = "", size = "md" }: ThemeToggleProps) {
  const { theme, toggleTheme, mounted } = useTheme();

  const isDark = !mounted || theme === "dark";

  const sizeClasses =
    size === "sm"
      ? "w-8 h-8 rounded-lg"
      : "w-9 h-9 sm:w-10 sm:h-10 rounded-xl";

  const iconSizes =
    size === "sm"
      ? "w-4 h-4"
      : "w-4 h-4 sm:w-[18px] sm:h-[18px]";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={`relative inline-flex items-center justify-center transition-all duration-300 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#030712] focus-visible:ring-offset-slate-50 group shrink-0 ${sizeClasses} ${
        isDark
          ? "bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 hover:border-amber-400/40 text-amber-300 hover:shadow-[0_0_15px_rgba(251,191,36,0.2)]"
          : "bg-slate-100 hover:bg-slate-200 border border-slate-200/90 hover:border-indigo-500/40 text-indigo-600 hover:shadow-[0_0_15px_rgba(99,102,241,0.2)]"
      } ${className}`}
    >
      {isDark ? (
        <Sun
          className={`${iconSizes} transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110 active:scale-90`}
        />
      ) : (
        <Moon
          className={`${iconSizes} transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110 active:scale-90`}
        />
      )}
    </button>
  );
}

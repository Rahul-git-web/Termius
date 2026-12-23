import React from "react";

export interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  glow?: "none" | "cyan" | "purple" | "indigo";
}

export function GlassCard({
  children,
  className = "",
  hoverEffect = false,
  glow = "none",
}: GlassCardProps) {
  const glowStyles = {
    none: "",
    cyan: "dark:hover:shadow-[0_0_30px_-5px_rgba(56,189,248,0.25)] hover:shadow-[0_0_25px_-5px_rgba(2,132,199,0.25)] dark:hover:border-cyan-500/30 hover:border-cyan-400/50",
    purple: "dark:hover:shadow-[0_0_30px_-5px_rgba(168,85,247,0.25)] hover:shadow-[0_0_25px_-5px_rgba(147,51,234,0.25)] dark:hover:border-purple-500/30 hover:border-purple-400/50",
    indigo: "dark:hover:shadow-[0_0_30px_-5px_rgba(99,102,241,0.25)] hover:shadow-[0_0_25px_-5px_rgba(99,102,241,0.25)] dark:hover:border-indigo-500/30 hover:border-indigo-400/50",
  };

  const hoverClasses = hoverEffect
    ? "transition-all duration-300 hover:-translate-y-1 dark:hover:border-white/20 hover:border-slate-300 " +
      glowStyles[glow]
    : "";

  return (
    <div
      className={`relative rounded-2xl dark:bg-[#090f26]/60 bg-white/85 backdrop-blur-md dark:border-white/[0.08] border-slate-200/90 p-6 dark:shadow-xl shadow-md shadow-slate-200/50 transition-colors duration-200 ${hoverClasses} ${className}`}
    >
      {children}
    </div>
  );
}

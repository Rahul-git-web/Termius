import React from "react";

export interface SectionHeadingProps {
  badge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  badge,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-2 ${alignment} ${className}`}>
      {badge && (
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider dark:bg-cyan-500/10 bg-indigo-50 dark:text-cyan-400 text-indigo-700 dark:border-cyan-500/20 border-indigo-200/80 w-fit">
          <span className="w-1.5 h-1.5 rounded-full dark:bg-cyan-400 bg-indigo-600 animate-pulse" />
          {badge}
        </div>
      )}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r dark:from-white dark:via-slate-100 dark:to-slate-400 from-slate-900 via-slate-800 to-indigo-900">
        {title}
      </h2>
      {description && (
        <p className="dark:text-slate-400 text-slate-600 text-sm sm:text-base max-w-2xl font-normal leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

import React from "react";
import { Sparkles, Rocket, Radio, CheckCircle2, Calendar } from "lucide-react";

interface MissionHeroProps {
  totalCount: number;
  activeCount: number;
  completedCount: number;
  plannedCount: number;
}

export function MissionHero({
  totalCount,
  activeCount,
  completedCount,
  plannedCount,
}: MissionHeroProps) {
  return (
    <section className="relative w-full pb-8 pt-2 sm:pt-6 border-b dark:border-white/[0.08] border-slate-200">
      <div className="flex flex-col gap-4 max-w-4xl">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider dark:bg-purple-500/10 bg-purple-50 dark:text-purple-300 text-purple-700 border dark:border-purple-500/25 border-purple-200 w-fit">
          <Sparkles className="w-3.5 h-3.5 dark:text-purple-400 text-purple-600" />
          <span>Humanity&apos;s Cosmic Expeditions Archive</span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-transparent bg-clip-text dark:bg-gradient-to-r dark:from-white dark:via-purple-100 dark:to-indigo-300 bg-gradient-to-r from-slate-900 via-purple-900 to-indigo-700">
          Space Missions
        </h1>

        {/* Description */}
        <p className="text-sm sm:text-base dark:text-slate-400 text-slate-600 max-w-2xl font-normal leading-relaxed">
          Chronicles of historic lunar expeditions, interstellar voyagers, orbital space stations,
          Martian rovers, and next-generation deep space observatories advancing humanity&apos;s reach.
        </p>

        {/* Telemetry Pills */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl dark:bg-white/[0.03] bg-white border dark:border-white/10 border-slate-200 text-xs dark:text-slate-300 text-slate-700 font-mono shadow-sm">
            <Rocket className="w-3.5 h-3.5 dark:text-purple-400 text-purple-600" />
            <span><strong className="dark:text-white text-slate-900">{totalCount}</strong> Documented Missions</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl dark:bg-white/[0.03] bg-white border dark:border-white/10 border-slate-200 text-xs dark:text-slate-300 text-slate-700 font-mono shadow-sm">
            <Radio className="w-3.5 h-3.5 dark:text-emerald-400 text-emerald-600" />
            <span><strong className="dark:text-white text-slate-900">{activeCount}</strong> Active in Flight</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl dark:bg-white/[0.03] bg-white border dark:border-white/10 border-slate-200 text-xs dark:text-slate-300 text-slate-700 font-mono shadow-sm">
            <CheckCircle2 className="w-3.5 h-3.5 dark:text-indigo-400 text-indigo-600" />
            <span><strong className="dark:text-white text-slate-900">{completedCount}</strong> Historic Successes</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl dark:bg-white/[0.03] bg-white border dark:border-white/10 border-slate-200 text-xs dark:text-slate-300 text-slate-700 font-mono shadow-sm">
            <Calendar className="w-3.5 h-3.5 dark:text-amber-400 text-amber-600" />
            <span><strong className="dark:text-white text-slate-900">{plannedCount}</strong> Upcoming Targets</span>
          </div>
        </div>
      </div>
    </section>
  );
}

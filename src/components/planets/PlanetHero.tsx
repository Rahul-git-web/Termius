import React from "react";
import { Sparkles, Globe, Compass, Orbit } from "lucide-react";

interface PlanetHeroProps {
  totalCount: number;
  terrestrialCount: number;
  giantCount: number;
}

export function PlanetHero({
  totalCount,
  terrestrialCount,
  giantCount,
}: PlanetHeroProps) {
  return (
    <section className="relative w-full pb-8 pt-2 sm:pt-6 border-b dark:border-white/[0.08] border-slate-200">
      <div className="flex flex-col gap-4 max-w-4xl">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider dark:bg-cyan-500/10 bg-cyan-50 dark:text-cyan-400 text-cyan-700 border dark:border-cyan-500/25 border-cyan-200 w-fit">
          <Sparkles className="w-3.5 h-3.5 dark:text-cyan-400 text-cyan-600" />
          <span>Solar System Planetary Archive</span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-transparent bg-clip-text dark:bg-gradient-to-r dark:from-white dark:via-slate-100 dark:to-slate-400 bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-700">
          Planets Explorer
        </h1>

        {/* Description */}
        <p className="text-sm sm:text-base dark:text-slate-400 text-slate-600 max-w-2xl font-normal leading-relaxed">
          Comprehensive astrophysical surveys, surface properties, orbital parameters,
          and atmospheric telemetry for all eight primary planets orbiting our Sun.
        </p>

        {/* Fast Telemetry Pills */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl dark:bg-white/[0.03] bg-white border dark:border-white/10 border-slate-200 text-xs dark:text-slate-300 text-slate-700 font-mono shadow-sm">
            <Globe className="w-3.5 h-3.5 dark:text-cyan-400 text-cyan-600" />
            <span><strong className="dark:text-white text-slate-900">{totalCount}</strong> Primary Worlds</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl dark:bg-white/[0.03] bg-white border dark:border-white/10 border-slate-200 text-xs dark:text-slate-300 text-slate-700 font-mono shadow-sm">
            <Compass className="w-3.5 h-3.5 dark:text-amber-400 text-amber-600" />
            <span><strong className="dark:text-white text-slate-900">{terrestrialCount}</strong> Terrestrial Worlds</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl dark:bg-white/[0.03] bg-white border dark:border-white/10 border-slate-200 text-xs dark:text-slate-300 text-slate-700 font-mono shadow-sm">
            <Orbit className="w-3.5 h-3.5 dark:text-indigo-400 text-indigo-600" />
            <span><strong className="dark:text-white text-slate-900">{giantCount}</strong> Gas &amp; Ice Giants</span>
          </div>
        </div>
      </div>
    </section>
  );
}

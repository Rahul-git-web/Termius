import React from "react";
import { Sparkles, Orbit, Compass, Radio } from "lucide-react";

interface GalaxyHeroProps {
  totalCount: number;
  spiralCount: number;
  otherCount: number;
}

export function GalaxyHero({
  totalCount,
  spiralCount,
  otherCount,
}: GalaxyHeroProps) {
  return (
    <section className="relative w-full pb-8 pt-2 sm:pt-6 border-b dark:border-white/[0.08] border-slate-200">
      <div className="flex flex-col gap-4 max-w-4xl">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider dark:bg-indigo-500/10 bg-indigo-50 dark:text-indigo-300 text-indigo-700 border dark:border-indigo-500/25 border-indigo-200 w-fit">
          <Sparkles className="w-3.5 h-3.5 dark:text-indigo-400 text-indigo-600" />
          <span>Extragalactic Cartography Archive</span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-transparent bg-clip-text dark:bg-gradient-to-r dark:from-white dark:via-indigo-100 dark:to-indigo-300 bg-gradient-to-r from-slate-900 via-indigo-900 to-indigo-600">
          Galaxy Explorer
        </h1>

        {/* Description */}
        <p className="text-sm sm:text-base dark:text-slate-400 text-slate-600 max-w-2xl font-normal leading-relaxed">
          Traverse vast cosmic islands, grand-design spiral arms, supergiant ellipticals,
          and relativistic black hole nuclei across millions of light-years.
        </p>

        {/* Telemetry Badges */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl dark:bg-white/[0.03] bg-white border dark:border-white/10 border-slate-200 text-xs dark:text-slate-300 text-slate-700 font-mono shadow-sm">
            <Orbit className="w-3.5 h-3.5 dark:text-indigo-400 text-indigo-600" />
            <span><strong className="dark:text-white text-slate-900">{totalCount}</strong> Cataloged Galaxies</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl dark:bg-white/[0.03] bg-white border dark:border-white/10 border-slate-200 text-xs dark:text-slate-300 text-slate-700 font-mono shadow-sm">
            <Compass className="w-3.5 h-3.5 dark:text-cyan-400 text-cyan-600" />
            <span><strong className="dark:text-white text-slate-900">{spiralCount}</strong> Spiral &amp; Barred Systems</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl dark:bg-white/[0.03] bg-white border dark:border-white/10 border-slate-200 text-xs dark:text-slate-300 text-slate-700 font-mono shadow-sm">
            <Radio className="w-3.5 h-3.5 dark:text-purple-400 text-purple-600" />
            <span><strong className="dark:text-white text-slate-900">{otherCount}</strong> Elliptical, Lenticular &amp; Dwarf Worlds</span>
          </div>
        </div>
      </div>
    </section>
  );
}

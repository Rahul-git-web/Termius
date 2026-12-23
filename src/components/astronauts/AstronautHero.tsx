import { Users, Award, Compass, Timer } from "lucide-react";

interface AstronautHeroProps {
  totalCount: number;
  activeCount: number;
  evaPioneersCount: number;
}

export function AstronautHero({ totalCount, activeCount, evaPioneersCount }: AstronautHeroProps) {
  return (
    <div className="relative mb-10 overflow-hidden rounded-2xl border dark:border-indigo-500/20 border-indigo-200 dark:bg-gradient-to-b dark:from-indigo-950/40 dark:via-slate-900/60 dark:to-slate-950/80 bg-gradient-to-b from-indigo-50/90 via-white to-slate-50 p-6 sm:p-8 md:p-10 backdrop-blur-md shadow-sm">
      {/* Decorative ambient radial glows */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full dark:bg-cyan-500/10 bg-cyan-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full dark:bg-purple-500/10 bg-purple-400/15 blur-3xl" />

      <div className="relative z-10 max-w-4xl">
        <div className="inline-flex items-center gap-2 rounded-full border dark:border-cyan-500/30 border-cyan-200 dark:bg-cyan-500/10 bg-cyan-50 px-3.5 py-1 text-xs font-mono font-medium uppercase tracking-wider dark:text-cyan-300 text-cyan-700 mb-4">
          <Compass className="h-3.5 w-3.5 animate-pulse dark:text-cyan-400 text-cyan-600" />
          <span>Human Spaceflight Corps Manifest</span>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight dark:text-slate-100 text-slate-900 sm:text-4xl md:text-5xl">
          Astronaut Profiles
        </h1>

        <p className="mt-3 text-base sm:text-lg dark:text-slate-300 text-slate-600 leading-relaxed max-w-3xl">
          Biographies, orbital flight logs, spacewalk records, and interplanetary milestones of the
          courageous astronauts and cosmonauts who have expanded humanity&apos;s frontier beyond Earth.
        </p>

        {/* Dynamic Telemetry Badges */}
        <div className="mt-6 flex flex-wrap gap-3">
          <div className="inline-flex items-center gap-2 rounded-lg border dark:border-slate-700/60 border-slate-200 dark:bg-slate-800/40 bg-white px-3.5 py-1.5 text-xs font-mono dark:text-slate-300 text-slate-700 shadow-sm">
            <Users className="h-4 w-4 dark:text-cyan-400 text-cyan-600" />
            <span><strong className="dark:text-white text-slate-900">{totalCount}</strong> Documented Voyagers</span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-lg border dark:border-emerald-500/30 border-emerald-200 dark:bg-emerald-500/10 bg-emerald-50 px-3.5 py-1.5 text-xs font-mono dark:text-emerald-300 text-emerald-700">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span><strong className="dark:text-emerald-200 text-emerald-900">{activeCount}</strong> Active in Flight / Commands</span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-lg border dark:border-purple-500/30 border-purple-200 dark:bg-purple-500/10 bg-purple-50 px-3.5 py-1.5 text-xs font-mono dark:text-purple-300 text-purple-700">
            <Award className="h-4 w-4 dark:text-purple-400 text-purple-600" />
            <span><strong className="dark:text-purple-200 text-purple-900">{evaPioneersCount}</strong> Spacewalk Pioneers</span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-lg border dark:border-amber-500/30 border-amber-200 dark:bg-amber-500/10 bg-amber-50 px-3.5 py-1.5 text-xs font-mono dark:text-amber-300 text-amber-800">
            <Timer className="h-4 w-4 dark:text-amber-400 text-amber-600" />
            <span><strong className="dark:text-amber-200 text-amber-900">675+ Days</strong> Record Orbital Flight</span>
          </div>
        </div>
      </div>
    </div>
  );
}

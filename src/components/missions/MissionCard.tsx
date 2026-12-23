import Link from "next/link";
import { ArrowRight, Calendar, Rocket, Compass } from "lucide-react";
import { MissionData } from "@/types";
import { GlassCard } from "@/components/ui/GlassCard";

interface MissionCardProps {
  mission: MissionData;
}

export function MissionCard({ mission }: MissionCardProps) {
  const statusStyles = {
    Active: {
      badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/25",
      dot: "bg-emerald-400 animate-ping",
      glow: "cyan" as const,
    },
    Completed: {
      badge: "bg-indigo-500/10 text-indigo-300 border-indigo-500/25",
      dot: "bg-indigo-400",
      glow: "indigo" as const,
    },
    Planned: {
      badge: "bg-amber-500/10 text-amber-300 border-amber-500/25",
      dot: "bg-amber-400",
      glow: "purple" as const,
    },
    Failed: {
      badge: "bg-rose-500/10 text-rose-300 border-rose-500/25",
      dot: "bg-rose-400",
      glow: "purple" as const,
    },
  };

  const statusConfig = statusStyles[mission.status] || statusStyles.Completed;

  return (
    <GlassCard
      hoverEffect
      glow={statusConfig.glow}
      className="flex flex-col justify-between p-6 h-full"
    >
      <div className="space-y-4">
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span
              className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border flex items-center gap-1.5 ${statusConfig.badge}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${statusConfig.dot}`} />
              <span>{mission.status}</span>
            </span>
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-slate-300">
              {mission.agency}
            </span>
          </div>

          <span className="text-xs text-slate-400 font-mono text-right truncate">
            {mission.launchDate.split(",")[1]?.trim() || mission.launchDate.split(" ")[0]}
          </span>
        </div>

        {/* Visual Mission Artwork Canvas */}
        <div className="relative w-full h-40 rounded-xl bg-black/50 border border-white/[0.08] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.15),transparent_70%)]" />

          {/* Morphological Spacecraft Visualizations */}
          {mission.slug.includes("apollo") || mission.slug.includes("artemis") ? (
            /* Lunar Landing / Crewed Command Module Artwork */
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Moon Surface Horizon */}
              <div className="absolute -bottom-8 w-60 h-24 rounded-[50%] bg-[#334155]/60 border-t border-slate-400/40" />
              {/* Lunar Lander / Command Module Body */}
              <div className="relative w-16 h-14 bg-gradient-to-t from-amber-600 via-amber-400 to-white rounded-lg shadow-[0_0_20px_rgba(245,158,11,0.5)] flex items-center justify-center">
                <div className="w-10 h-8 bg-slate-900 rounded-md border border-amber-300/60" />
                {/* Lander legs */}
                <div className="absolute -bottom-2 -left-3 w-4 h-0.5 bg-slate-300 rotate-45" />
                <div className="absolute -bottom-2 -right-3 w-4 h-0.5 bg-slate-300 -rotate-45" />
              </div>
              {/* Distant Earth in Sky */}
              <div className="absolute top-4 right-6 w-7 h-7 rounded-full bg-gradient-to-tr from-blue-700 via-cyan-500 to-emerald-400 shadow-[0_0_12px_rgba(56,189,248,0.6)]" />
            </div>
          ) : mission.slug.includes("voyager") || mission.slug.includes("new-horizons") ? (
            /* Deep Space Interstellar Probe */
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Interstellar Particle Trail */}
              <div className="absolute w-44 h-0.5 bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent rotate-[-20deg]" />
              {/* High-Gain Antenna Dish */}
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-slate-700 via-amber-200/90 to-white shadow-[0_0_25px_rgba(250,204,21,0.5)] flex items-center justify-center">
                <div className="w-6 h-6 rounded-full bg-slate-900 border border-amber-300" />
              </div>
              {/* Boom / RTG */}
              <div className="absolute w-24 h-1.5 bg-slate-400 rotate-45 translate-x-4 translate-y-3" />
            </div>
          ) : mission.slug.includes("webb") ? (
            /* JWST Golden Hexagonal Primary Mirror */
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="w-22 h-22 rounded-2xl bg-gradient-to-tr from-amber-600 via-yellow-400 to-amber-200 rotate-12 shadow-[0_0_30px_rgba(245,158,11,0.8)] flex items-center justify-center border border-amber-300">
                <div className="w-12 h-12 rounded-lg bg-black/60 border border-yellow-200/80 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-white shadow-[0_0_10px_white]" />
                </div>
              </div>
              {/* 5-layer Sunshield Silhouette */}
              <div className="absolute -bottom-1 w-44 h-6 bg-gradient-to-r from-purple-500/40 via-indigo-400/60 to-purple-500/40 rounded-full blur-[1px]" />
            </div>
          ) : mission.slug.includes("hubble") ? (
            /* Hubble Space Telescope Cylinder & Solar Wings */
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Solar array wings */}
              <div className="absolute w-40 h-8 bg-gradient-to-r from-cyan-500/40 via-sky-300/60 to-cyan-500/40 rounded border border-cyan-400/40" />
              {/* Telescope optical tube */}
              <div className="relative w-12 h-20 bg-gradient-to-b from-slate-200 via-slate-400 to-slate-700 rounded-lg shadow-[0_0_25px_rgba(56,189,248,0.5)] border border-white/60 flex items-center justify-center">
                <div className="w-8 h-2 bg-black rounded-full" />
              </div>
            </div>
          ) : mission.slug.includes("station") ? (
            /* ISS Modular Complex & Solar Arrays */
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Main Solar Truss */}
              <div className="absolute w-44 h-4 bg-gradient-to-r from-amber-400/50 via-slate-300 to-amber-400/50 rounded-sm" />
              {/* Solar Panels Grid */}
              <div className="absolute -top-3 left-4 w-10 h-16 bg-blue-950/80 border border-blue-400/40 rounded-sm" />
              <div className="absolute -top-3 right-4 w-10 h-16 bg-blue-950/80 border border-blue-400/40 rounded-sm" />
              {/* Center Modules */}
              <div className="relative w-14 h-8 bg-white/90 rounded-md shadow-[0_0_20px_white] border border-slate-300" />
            </div>
          ) : mission.slug.includes("chandrayaan") ? (
            /* Chandrayaan-3 Vikram Lander & Pragyan */
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Lunar South Pole Terrain */}
              <div className="absolute -bottom-8 w-60 h-24 rounded-[50%] bg-[#1e293b]/80 border-t border-cyan-400/30" />
              {/* Vikram Lander with Tricolor Accent */}
              <div className="relative w-16 h-14 bg-gradient-to-t from-slate-800 via-slate-200 to-white rounded-lg shadow-[0_0_25px_rgba(13,148,136,0.5)] border border-teal-400/40 flex items-center justify-center">
                <div className="w-10 h-2 bg-gradient-to-r from-orange-500 via-white to-green-600 rounded-sm" />
              </div>
            </div>
          ) : (
            /* Mars Rover (Perseverance / Curiosity) */
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Martian Rust Surface */}
              <div className="absolute -bottom-8 w-60 h-24 rounded-[50%] bg-[#7c2d12]/80 border-t border-orange-500/40" />
              {/* Rover Body & Mast */}
              <div className="relative w-18 h-10 bg-slate-300 rounded shadow-[0_0_20px_rgba(234,88,12,0.6)] flex items-center justify-center">
                {/* Mast Camera */}
                <div className="absolute -top-6 left-3 w-1.5 h-6 bg-slate-400" />
                <div className="absolute -top-8 left-1.5 w-4.5 h-3 bg-black border border-orange-400 rounded-xs" />
                {/* Wheels */}
                <div className="absolute -bottom-2 -left-2 w-4 h-4 rounded-full bg-slate-900 border border-slate-500" />
                <div className="absolute -bottom-2 left-6 w-4 h-4 rounded-full bg-slate-900 border border-slate-500" />
                <div className="absolute -bottom-2 -right-2 w-4 h-4 rounded-full bg-slate-900 border border-slate-500" />
              </div>
            </div>
          )}

          <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 border border-white/10 text-[9px] font-mono text-slate-400">
            CSS Spacecraft Sim
          </div>
        </div>

        {/* Mission Title & Target */}
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-xl font-bold text-slate-100">{mission.name}</h3>
          </div>
          {mission.alternateName && (
            <p className="text-xs text-purple-300 font-mono mt-0.5">
              {mission.alternateName}
            </p>
          )}
          <p className="text-xs sm:text-sm text-slate-400 mt-2 line-clamp-2 leading-relaxed">
            {mission.description}
          </p>
        </div>

        {/* Fast Specs Matrix */}
        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/[0.06] text-center">
          <div className="p-2 rounded-lg bg-white/[0.02]">
            <span className="block text-[10px] text-slate-500 uppercase font-mono flex items-center justify-center gap-1">
              <Calendar className="w-3 h-3 text-slate-400" /> Launch
            </span>
            <span className="text-xs font-semibold text-slate-200 font-mono truncate block mt-0.5">
              {mission.launchDate.split(",")[0]}
            </span>
          </div>
          <div className="p-2 rounded-lg bg-white/[0.02]">
            <span className="block text-[10px] text-slate-500 uppercase font-mono flex items-center justify-center gap-1">
              <Rocket className="w-3 h-3 text-purple-400" /> Rocket
            </span>
            <span
              className="text-xs font-semibold text-slate-200 font-mono truncate block mt-0.5"
              title={mission.launchVehicle}
            >
              {mission.launchVehicle.split(" ")[0]}
            </span>
          </div>
          <div className="p-2 rounded-lg bg-white/[0.02]">
            <span className="block text-[10px] text-slate-500 uppercase font-mono flex items-center justify-center gap-1">
              <Compass className="w-3 h-3 text-cyan-400" /> Target
            </span>
            <span
              className="text-xs font-semibold text-slate-200 font-mono truncate block mt-0.5"
              title={mission.destination}
            >
              {mission.destination.split(" ")[0]}
            </span>
          </div>
        </div>
      </div>

      {/* Action CTA */}
      <Link
        href={`/missions/${mission.slug}`}
        className="inline-flex items-center justify-between w-full mt-6 pt-3 border-t border-white/[0.06] text-xs sm:text-sm font-semibold text-purple-400 hover:text-purple-300 transition-colors group"
      >
        <span>Examine Mission Dossier</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>
    </GlassCard>
  );
}

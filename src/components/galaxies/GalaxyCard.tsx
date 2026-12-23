import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GalaxyData } from "@/types";
import { GlassCard } from "@/components/ui/GlassCard";

interface GalaxyCardProps {
  galaxy: GalaxyData;
}

export function GalaxyCard({ galaxy }: GalaxyCardProps) {
  const typeBadgeStyles = {
    "Barred Spiral": "bg-indigo-500/10 text-indigo-300 border-indigo-500/25",
    "Grand Design Spiral": "bg-cyan-500/10 text-cyan-300 border-cyan-500/25",
    Spiral: "bg-teal-500/10 text-teal-300 border-teal-500/25",
    Elliptical: "bg-amber-500/10 text-amber-300 border-amber-500/25",
    Lenticular: "bg-orange-500/10 text-orange-300 border-orange-500/25",
    Irregular: "bg-fuchsia-500/10 text-fuchsia-300 border-fuchsia-500/25",
  };

  const glowStyle = {
    "Barred Spiral": "indigo" as const,
    "Grand Design Spiral": "cyan" as const,
    Spiral: "cyan" as const,
    Elliptical: "purple" as const,
    Lenticular: "purple" as const,
    Irregular: "indigo" as const,
  };

  return (
    <GlassCard
      hoverEffect
      glow={glowStyle[galaxy.galaxyType] || "indigo"}
      className="flex flex-col justify-between p-6 h-full"
    >
      <div className="space-y-4">
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2">
          <span
            className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border ${typeBadgeStyles[galaxy.galaxyType] || "bg-indigo-500/10 text-indigo-300 border-indigo-500/25"}`}
          >
            {galaxy.galaxyType}
          </span>
          <span className="text-xs text-slate-400 font-mono text-right truncate">
            {galaxy.distanceLightYears === 0
              ? "0 ly (Home)"
              : `${(galaxy.distanceLightYears! / 1000000).toFixed(2)}M ly`}
          </span>
        </div>

        {/* Visual Extragalactic Artwork */}
        <div className="relative w-full h-44 rounded-xl bg-black/50 border border-white/[0.08] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.15),transparent_70%)]" />

          {/* Morphological Artworks */}
          {galaxy.slug === "sombrero" ? (
            /* Sombrero Edge-On Luminous Bulge with Equatorial Dark Dust Lane */
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="w-36 h-20 rounded-[50%] bg-gradient-to-t from-amber-200/90 via-amber-400/70 to-transparent blur-[2px] shadow-[0_0_35px_rgba(245,158,11,0.6)]" />
              <div className="absolute w-44 h-2 bg-[#030712] rounded-full shadow-[0_0_8px_rgba(0,0,0,0.9)]" />
              <div className="absolute w-48 h-0.5 bg-amber-900/60" />
            </div>
          ) : galaxy.slug === "messier-87" ? (
            /* Messier 87 Giant Elliptical Glow with Relativistic Jet */
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="w-32 h-32 rounded-full bg-gradient-to-r from-red-600/30 via-orange-400/60 to-yellow-200/90 blur-md shadow-[0_0_40px_rgba(239,68,68,0.5)]" />
              <div className="w-12 h-12 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.9)]" />
              {/* Relativistic Synchrotron Jet Line */}
              <div className="absolute w-28 h-1 bg-gradient-to-r from-cyan-400 via-sky-300 to-transparent rotate-[-35deg] translate-x-12 translate-y--4 shadow-[0_0_12px_rgba(56,189,248,0.9)]" />
            </div>
          ) : galaxy.galaxyType === "Barred Spiral" ? (
            /* Barred Spiral (Milky Way & Andromeda) */
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Outer Spiral Arms */}
              <div className="absolute w-36 h-36 rounded-full border-2 border-dashed border-indigo-400/30 animate-[spin_30s_linear_infinite]" />
              <div className="absolute w-28 h-28 rounded-full border border-cyan-400/40 rotate-45" />
              {/* Central Stellar Bar */}
              <div className="w-24 h-6 rounded-full bg-gradient-to-r from-indigo-500/70 via-white to-indigo-500/70 blur-[1px] rotate-[-25deg] shadow-[0_0_20px_rgba(99,102,241,0.7)]" />
              <div className="absolute w-8 h-8 rounded-full bg-white/90 blur-[1px] shadow-[0_0_25px_rgba(255,255,255,0.9)]" />
            </div>
          ) : galaxy.galaxyType === "Grand Design Spiral" || galaxy.galaxyType === "Spiral" ? (
            /* Grand Design Pinwheel / Whirlpool Spirals */
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="absolute w-36 h-36 rounded-full border border-dashed border-cyan-400/40 animate-[spin_25s_linear_infinite]" />
              <div className="absolute w-26 h-26 rounded-full border-2 border-indigo-400/50 rotate-12" />
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-400/40 via-white to-cyan-300/80 blur-[2px] shadow-[0_0_30px_rgba(56,189,248,0.7)]" />
              <div className="absolute w-6 h-6 rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,1)]" />
            </div>
          ) : (
            /* Irregular / Dwarf Magellanic Cloud */
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="w-28 h-18 rounded-[40%_60%_70%_30%] bg-gradient-to-br from-fuchsia-600/40 via-purple-400/60 to-pink-300/70 blur-[2px] rotate-12 shadow-[0_0_30px_rgba(217,70,239,0.5)]" />
              <div className="absolute w-5 h-5 rounded-full bg-white/90 shadow-[0_0_12px_rgba(255,255,255,0.8)] -translate-x-4 -translate-y-2" />
              <div className="absolute w-3 h-3 rounded-full bg-cyan-300/90 shadow-[0_0_8px_rgba(56,189,248,0.8)] translate-x-5 translate-y-3" />
            </div>
          )}

          {/* Educational Artwork Disclaimer Pill */}
          <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/70 border border-white/10 text-[9px] font-mono text-slate-400">
            CSS Morphology Sim
          </div>
        </div>

        {/* Galaxy Title & Subtitle */}
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-xl font-bold text-slate-100">{galaxy.name}</h3>
          </div>
          {galaxy.alternateName && (
            <p className="text-xs text-indigo-300 font-mono mt-0.5">
              {galaxy.alternateName}
            </p>
          )}
          <p className="text-xs sm:text-sm text-slate-400 mt-2 line-clamp-2 leading-relaxed">
            {galaxy.description}
          </p>
        </div>

        {/* Fast Specs Matrix */}
        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/[0.06] text-center">
          <div className="p-2 rounded-lg bg-white/[0.02]">
            <span className="block text-[10px] text-slate-500 uppercase font-mono">
              Diameter
            </span>
            <span className="text-xs font-semibold text-slate-200 font-mono">
              {galaxy.approximateDiameterLightYears.toLocaleString()} ly
            </span>
          </div>
          <div className="p-2 rounded-lg bg-white/[0.02]">
            <span className="block text-[10px] text-slate-500 uppercase font-mono">
              Stars
            </span>
            <span className="text-xs font-semibold text-slate-200 font-mono truncate block" title={galaxy.estimatedStarCount}>
              {galaxy.estimatedStarCount}
            </span>
          </div>
          <div className="p-2 rounded-lg bg-white/[0.02]">
            <span className="block text-[10px] text-slate-500 uppercase font-mono">
              Constellation
            </span>
            <span className="text-xs font-semibold text-slate-200 font-mono truncate block" title={galaxy.constellation}>
              {galaxy.constellation.split(" ")[0]}
            </span>
          </div>
        </div>
      </div>

      {/* Action CTA */}
      <Link
        href={`/galaxies/${galaxy.slug}`}
        className="inline-flex items-center justify-between w-full mt-6 pt-3 border-t border-white/[0.06] text-xs sm:text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors group"
      >
        <span>Examine Extragalactic Dossier</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>
    </GlassCard>
  );
}

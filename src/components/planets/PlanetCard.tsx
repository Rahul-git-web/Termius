import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PlanetData } from "@/types";
import { GlassCard } from "@/components/ui/GlassCard";

interface PlanetCardProps {
  planet: PlanetData;
}

export function PlanetCard({ planet }: PlanetCardProps) {
  const typeBadgeStyles = {
    Terrestrial: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    "Gas Giant": "bg-amber-500/10 text-amber-300 border-amber-500/20",
    "Ice Giant": "bg-sky-500/10 text-sky-300 border-sky-500/20",
  };

  const glowStyle = {
    Terrestrial: "cyan" as const,
    "Gas Giant": "purple" as const,
    "Ice Giant": "indigo" as const,
  };

  const au = (planet.distanceFromSunKm / 149597870.7).toFixed(2);

  return (
    <GlassCard hoverEffect glow={glowStyle[planet.type]} className="flex flex-col justify-between p-6 h-full">
      <div className="space-y-4">
        {/* Header Badge */}
        <div className="flex items-center justify-between">
          <span className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border ${typeBadgeStyles[planet.type]}`}>
            {planet.type}
          </span>
          <span className="text-xs text-slate-500 font-mono">
            {au} AU
          </span>
        </div>

        {/* CSS Planetary Sphere Artwork */}
        <div className="relative w-full h-40 rounded-xl bg-black/40 border border-white/[0.06] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.12),transparent_70%)]" />

          {/* Saturn-like or Uranus-like ring */}
          {planet.ring && (
            <div
              className={`absolute w-40 h-10 rounded-full border-2 border-amber-300/40 shadow-[0_0_15px_rgba(250,204,21,0.2)] ${
                planet.slug === "uranus"
                  ? "rotate-[75deg] border-cyan-300/40 shadow-[0_0_15px_rgba(56,189,248,0.2)]"
                  : "rotate-[-25deg]"
              }`}
            />
          )}

          {/* Spherical planet body */}
          <div
            className={`relative w-22 h-22 rounded-full bg-gradient-to-tr ${planet.artStyle} shadow-[inset_-10px_-10px_20px_rgba(0,0,0,0.85),0_0_25px_rgba(255,255,255,0.12)] flex items-center justify-center`}
          >
            <div className="absolute inset-0 rounded-full opacity-35 bg-[radial-gradient(ellipse_at_30%_30%,rgba(255,255,255,0.7),transparent_50%)]" />
          </div>
        </div>

        {/* Planet Info */}
        <div>
          <h3 className="text-2xl font-bold text-slate-100">{planet.name}</h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-2 line-clamp-3 leading-relaxed">
            {planet.description}
          </p>
        </div>

        {/* Fast Specs Matrix */}
        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/[0.06] text-center">
          <div className="p-2 rounded-lg bg-white/[0.02]">
            <span className="block text-[10px] text-slate-500 uppercase font-mono">Diameter</span>
            <span className="text-xs font-semibold text-slate-200 font-mono">
              {planet.diameterKm.toLocaleString()} km
            </span>
          </div>
          <div className="p-2 rounded-lg bg-white/[0.02]">
            <span className="block text-[10px] text-slate-500 uppercase font-mono">Moons</span>
            <span className="text-xs font-semibold text-slate-200 font-mono">
              {planet.moonCount}
            </span>
          </div>
          <div className="p-2 rounded-lg bg-white/[0.02]">
            <span className="block text-[10px] text-slate-500 uppercase font-mono">Mean Temp</span>
            <span className="text-xs font-semibold text-slate-200 font-mono">
              {planet.averageTemperatureC}°C
            </span>
          </div>
        </div>
      </div>

      {/* Action CTA */}
      <Link
        href={`/planets/${planet.slug}`}
        className="inline-flex items-center justify-between w-full mt-6 pt-3 border-t border-white/[0.06] text-xs sm:text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors group"
      >
        <span>Examine Planetary Dossier</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>
    </GlassCard>
  );
}

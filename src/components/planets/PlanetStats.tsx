import { PlanetData } from "@/types";
import { GlassCard } from "@/components/ui/GlassCard";
import {
  Maximize2,
  Compass,
  Thermometer,
  Gauge,
  RotateCw,
  Orbit,
  Moon,
  Layers,
} from "lucide-react";

interface PlanetStatsProps {
  planet: PlanetData;
}

export function PlanetStats({ planet }: PlanetStatsProps) {
  const au = (planet.distanceFromSunKm / 149597870.7).toFixed(2);
  const tempF = (planet.averageTemperatureC * 9) / 5 + 32;
  const earthG = (planet.gravityMs2 / 9.81).toFixed(2);
  const earthYears = (planet.orbitalPeriodDays / 365.25).toFixed(2);

  const stats = [
    {
      label: "Equatorial Diameter",
      value: `${planet.diameterKm.toLocaleString()} km`,
      sub: `${(planet.diameterKm / 12742).toFixed(2)}x Earth diameter`,
      icon: <Maximize2 className="w-4 h-4 text-cyan-400" />,
      glow: "cyan" as const,
    },
    {
      label: "Distance from Sun",
      value: `${au} AU`,
      sub: `${planet.distanceFromSunKm.toLocaleString()} km`,
      icon: <Compass className="w-4 h-4 text-indigo-400" />,
      glow: "indigo" as const,
    },
    {
      label: "Average Temperature",
      value: `${planet.averageTemperatureC}°C`,
      sub: `${tempF.toFixed(0)}°F (Mean surface/1-bar)`,
      icon: <Thermometer className="w-4 h-4 text-amber-400" />,
      glow: "purple" as const,
    },
    {
      label: "Surface Gravity",
      value: `${planet.gravityMs2} m/s²`,
      sub: `${earthG}x Earth gravity`,
      icon: <Gauge className="w-4 h-4 text-emerald-400" />,
      glow: "cyan" as const,
    },
    {
      label: "Rotation Period",
      value: `${Math.abs(planet.rotationPeriodHours).toLocaleString()} hrs`,
      sub: planet.rotationPeriodHours < 0 ? "Retrograde rotation (clockwise)" : "Prograde axial spin",
      icon: <RotateCw className="w-4 h-4 text-purple-400" />,
      glow: "purple" as const,
    },
    {
      label: "Orbital Period",
      value: `${planet.orbitalPeriodDays.toLocaleString()} days`,
      sub: `${earthYears} Earth orbital years`,
      icon: <Orbit className="w-4 h-4 text-sky-400" />,
      glow: "indigo" as const,
    },
    {
      label: "Confirmed Moons",
      value: `${planet.moonCount}`,
      sub: "Time-sensitive NASA/IAU confirmed",
      icon: <Moon className="w-4 h-4 text-cyan-300" />,
      glow: "cyan" as const,
    },
    {
      label: "Planetary Class",
      value: `${planet.type}`,
      sub: "Solar system classification",
      icon: <Layers className="w-4 h-4 text-indigo-300" />,
      glow: "indigo" as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {stats.map((stat, idx) => (
        <GlassCard key={idx} hoverEffect glow={stat.glow} className="p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
              Telemetry Spec
            </span>
            <div className="p-2 rounded-lg bg-white/[0.04] border border-white/10">
              {stat.icon}
            </div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-black font-mono text-slate-100">
              {stat.value}
            </div>
            <div className="text-xs font-semibold text-slate-300 mt-1">
              {stat.label}
            </div>
            <div className="text-[11px] text-slate-500 mt-1 font-mono">
              {stat.sub}
            </div>
          </div>
        </GlassCard>
      ))}
    </div>
  );
}

import {
  Building2,
  Flag,
  Activity,
  Rocket,
  Footprints,
  Clock,
  Calendar,
  Briefcase,
} from "lucide-react";
import { AstronautData } from "@/types";
import { GlassCard } from "@/components/ui/GlassCard";

interface AstronautStatsProps {
  astronaut: AstronautData;
}

export function AstronautStats({ astronaut }: AstronautStatsProps) {
  const stats = [
    {
      label: "Space Agency",
      value: astronaut.agency,
      subValue: astronaut.agencyCategory,
      icon: <Building2 className="h-5 w-5 text-cyan-400" />,
      glow: "cyan" as const,
    },
    {
      label: "Nationality",
      value: astronaut.nationality,
      subValue: astronaut.title,
      icon: <Flag className="h-5 w-5 text-indigo-400" />,
      glow: "indigo" as const,
    },
    {
      label: "Flight Status",
      value: astronaut.status,
      subValue:
        astronaut.status === "Active"
          ? "Certified Flight Crew"
          : astronaut.status === "Historical"
          ? "Retired Living Legend"
          : "Memorial Service Record",
      icon: <Activity className="h-5 w-5 text-emerald-400" />,
      glow: "cyan" as const,
    },
    {
      label: "Spaceflight Missions",
      value: `${astronaut.spaceflightCount} Flights`,
      subValue: `Completed orbital missions`,
      icon: <Rocket className="h-5 w-5 text-blue-400" />,
      glow: "indigo" as const,
    },
    {
      label: "Spacewalks (EVAs)",
      value: `${astronaut.spacewalkCount ?? 0} Spacewalks`,
      subValue: astronaut.totalSpacewalkTime ? `Duration: ${astronaut.totalSpacewalkTime}` : "No EVA registered",
      icon: <Footprints className="h-5 w-5 text-purple-400" />,
      glow: "purple" as const,
    },
    {
      label: "Cumulative Space Time",
      value: astronaut.totalTimeInSpace.split("(")[0].trim().split(",")[0],
      subValue: astronaut.totalTimeInSpace,
      icon: <Clock className="h-5 w-5 text-amber-400" />,
      glow: "cyan" as const,
    },
    {
      label: "Selection Class",
      value: astronaut.selectionYear ? `Class of ${astronaut.selectionYear}` : "Pioneer Selection",
      subValue: "Official corps appointment",
      icon: <Calendar className="h-5 w-5 text-teal-400" />,
      glow: "indigo" as const,
    },
    {
      label: "Primary Specialization",
      value: astronaut.role.split("/")[0].trim(),
      subValue: astronaut.role,
      icon: <Briefcase className="h-5 w-5 text-rose-400" />,
      glow: "purple" as const,
    },
  ];

  return (
    <section aria-labelledby="telemetry-specs-heading" className="space-y-4">
      <div className="flex items-center gap-2">
        <Rocket className="h-4 w-4 text-cyan-400" />
        <h2 id="telemetry-specs-heading" className="text-sm font-mono uppercase tracking-widest text-slate-300">
          Flight Telemetry & Astronautical Specifications
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <GlassCard key={idx} glow={stat.glow} className="p-4 sm:p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  {stat.label}
                </span>
                <div className="rounded-lg bg-slate-900/60 p-1.5 border border-slate-800">
                  {stat.icon}
                </div>
              </div>
              <p className="text-lg font-bold text-slate-100 font-mono tracking-tight line-clamp-1" title={stat.value}>
                {stat.value}
              </p>
            </div>
            <p className="text-xs text-slate-400 mt-2 line-clamp-1" title={stat.subValue}>
              {stat.subValue}
            </p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

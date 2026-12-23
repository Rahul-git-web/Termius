import { MissionData } from "@/types";
import { GlassCard } from "@/components/ui/GlassCard";
import {
  Rocket,
  Compass,
  Calendar,
  Building2,
  Orbit,
  Cpu,
  Users,
  ShieldCheck,
} from "lucide-react";

interface MissionStatsProps {
  mission: MissionData;
}

export function MissionStats({ mission }: MissionStatsProps) {
  const stats = [
    {
      label: "Operational Status",
      value: mission.status,
      sub: mission.endDate ? `Concluded: ${mission.endDate}` : "Active Flight Operations",
      icon: <ShieldCheck className="w-4 h-4 text-emerald-400" />,
      glow: "cyan" as const,
    },
    {
      label: "Primary Agency",
      value: mission.agency,
      sub: `${mission.agencyCategory} Consortium`,
      icon: <Building2 className="w-4 h-4 text-purple-400" />,
      glow: "purple" as const,
    },
    {
      label: "Launch Vehicle",
      value: mission.launchVehicle,
      sub: `Pad: ${mission.launchSite.split(",")[0]}`,
      icon: <Rocket className="w-4 h-4 text-cyan-400" />,
      glow: "cyan" as const,
    },
    {
      label: "Launch Date",
      value: mission.launchDate.split(",")[0],
      sub: mission.launchDate,
      icon: <Calendar className="w-4 h-4 text-indigo-400" />,
      glow: "indigo" as const,
    },
    {
      label: "Target Destination",
      value: mission.destination.split("(")[0].trim(),
      sub: mission.destination,
      icon: <Compass className="w-4 h-4 text-amber-400" />,
      glow: "purple" as const,
    },
    {
      label: "Orbital Trajectory",
      value: mission.missionType,
      sub: mission.orbitOrTrajectory,
      icon: <Orbit className="w-4 h-4 text-sky-400" />,
      glow: "indigo" as const,
    },
    {
      label: "Spacecraft Hardware",
      value: mission.spacecraft.split("(")[0].trim(),
      sub: mission.spacecraft,
      icon: <Cpu className="w-4 h-4 text-indigo-300" />,
      glow: "cyan" as const,
    },
    {
      label: "Flight Manifest",
      value: mission.crew ? `${mission.crew.length} Astronauts` : "Autonomous Robotic",
      sub: mission.crew ? mission.crew[0].split("(")[0].trim() : "Uncrewed Deep Space Probe",
      icon: <Users className="w-4 h-4 text-emerald-400" />,
      glow: "indigo" as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, idx) => (
        <GlassCard
          key={idx}
          glow={stat.glow}
          hoverEffect
          className="p-5 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                Flight Telemetry
              </span>
              <div className="p-2 rounded-lg bg-white/[0.04] border border-white/10">
                {stat.icon}
              </div>
            </div>

            <div className="text-base sm:text-lg font-bold font-mono text-slate-100 leading-snug">
              {stat.value}
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-white/[0.06]">
            <div className="text-xs font-semibold text-slate-300">
              {stat.label}
            </div>
            <div
              className="text-[11px] text-slate-500 mt-0.5 font-mono line-clamp-1"
              title={stat.sub}
            >
              {stat.sub}
            </div>
          </div>
        </GlassCard>
      ))}
    </div>
  );
}

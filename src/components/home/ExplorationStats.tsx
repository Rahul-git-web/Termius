import { Globe, Orbit, Rocket, Users } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

export function ExplorationStats() {
  const stats = [
    {
      value: "8",
      label: "Solar System Planets",
      description: "Terrestrial & Jovian worlds in heliocentric orbit",
      icon: <Globe className="w-5 h-5 text-cyan-400" />,
      color: "text-cyan-300",
      glow: "cyan" as const,
    },
    {
      value: "100B+",
      label: "Estimated Galaxies",
      description: "Observable deep-space stellar formations (astronomical estimate)",
      icon: <Orbit className="w-5 h-5 text-indigo-400" />,
      color: "text-indigo-300",
      glow: "indigo" as const,
    },
    {
      value: "Historic & Active",
      label: "Space Missions",
      description: "Human voyages and interplanetary robotic probes",
      icon: <Rocket className="w-5 h-5 text-purple-400" />,
      color: "text-purple-300",
      glow: "purple" as const,
    },
    {
      value: "Global Explorers",
      label: "Astronaut Profiles",
      description: "Spacefarers, lunar walkers, and mission commanders",
      icon: <Users className="w-5 h-5 text-emerald-400" />,
      color: "text-emerald-300",
      glow: "cyan" as const,
    },
  ];

  return (
    <section className="w-full my-6 sm:my-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, idx) => (
          <GlassCard key={idx} hoverEffect glow={stat.glow} className="flex flex-col justify-between p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10">
                {stat.icon}
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
                Telemetry
              </span>
            </div>
            <div>
              <div className={`text-2xl sm:text-3xl font-black font-mono tracking-tight ${stat.color}`}>
                {stat.value}
              </div>
              <h2 className="text-sm font-semibold text-slate-200 mt-1">
                {stat.label}
              </h2>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                {stat.description}
              </p>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

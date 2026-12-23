import Link from "next/link";
import { Rocket, ArrowRight, CheckCircle, Orbit } from "lucide-react";
import { AstronautMissionParticipation } from "@/types";
import { GlassCard } from "@/components/ui/GlassCard";

interface AstronautMissionsProps {
  missions: AstronautMissionParticipation[];
  astronautName: string;
}

export function AstronautMissions({ missions, astronautName }: AstronautMissionsProps) {
  return (
    <section aria-labelledby="astronaut-missions-heading" className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <Rocket className="h-5 w-5 text-cyan-400" />
          <div>
            <h2 id="astronaut-missions-heading" className="text-lg font-bold text-slate-100">
              Spaceflight Flight Manifest & Expeditions
            </h2>
            <p className="text-xs text-slate-400">
              Documented orbital expeditions and flight assignments for {astronautName}
            </p>
          </div>
        </div>
        <span className="text-xs font-mono text-slate-400">
          {missions.length} Registered Expedition{missions.length === 1 ? "" : "s"}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {missions.map((mission, idx) => {
          const hasLinkedMission = Boolean(mission.missionSlug);

          return (
            <GlassCard
              key={idx}
              glow={hasLinkedMission ? "cyan" : "indigo"}
              className="flex flex-col justify-between p-6 h-full group"
            >
              <div>
                {/* Mission Header */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-xs font-mono font-bold text-cyan-300">
                      {mission.year}
                    </span>
                    {mission.craftOrStation && (
                      <span className="rounded-md border border-slate-700/60 bg-slate-800/40 px-2 py-0.5 text-[11px] font-mono text-slate-300">
                        {mission.craftOrStation}
                      </span>
                    )}
                  </div>

                  {hasLinkedMission ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-mono text-emerald-300">
                      <Orbit className="h-3 w-3 text-emerald-400" />
                      <span>Archive Linked</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full border border-slate-700/40 bg-slate-800/30 px-2 py-0.5 text-[10px] font-mono text-slate-400">
                      <CheckCircle className="h-3 w-3 text-slate-500" />
                      <span>Flight Record</span>
                    </span>
                  )}
                </div>

                {/* Mission Title & Role */}
                <h3 className="text-xl font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                  {mission.name}
                </h3>
                <p className="text-xs font-mono font-medium text-indigo-400 mt-1">
                  Flight Role: {mission.role}
                </p>

                {/* Description */}
                <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {mission.description}
                </p>
              </div>

              {/* Linked Mission Button if mission exists in Space Missions module */}
              <div className="mt-6 pt-4 border-t border-slate-800/80">
                {hasLinkedMission ? (
                  <Link
                    href={`/missions/${mission.missionSlug}`}
                    className="inline-flex items-center justify-between w-full rounded-xl border border-cyan-500/30 bg-cyan-950/20 px-4 py-2.5 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-500/50 transition-all group/btn"
                  >
                    <span>Examine {mission.name} Mission Dossier</span>
                    <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform text-cyan-400" />
                  </Link>
                ) : (
                  <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
                    <span>Flight manifest certified</span>
                    <span className="text-[11px] text-slate-600">Historical archive catalog</span>
                  </div>
                )}
              </div>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
}

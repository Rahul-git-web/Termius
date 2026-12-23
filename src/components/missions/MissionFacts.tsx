import { MissionData } from "@/types";
import { GlassCard } from "@/components/ui/GlassCard";
import {
  Target,
  Trophy,
  Cpu,
  Sparkles,
  ExternalLink,
  Users,
} from "lucide-react";

interface MissionFactsProps {
  mission: MissionData;
}

export function MissionFacts({ mission }: MissionFactsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Objectives & Achievements */}
      <GlassCard glow="indigo" className="p-6 space-y-6">
        {/* Objectives */}
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-indigo-400">
            <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100">
                Mission Objectives
              </h3>
              <span className="text-[10px] text-slate-500 uppercase font-mono">
                Primary Flight Goals
              </span>
            </div>
          </div>

          <ul className="space-y-2 pt-1">
            {mission.objectives.map((obj, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0 mt-1.5" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Achievements */}
        <div className="space-y-3 pt-4 border-t border-white/[0.08]">
          <div className="flex items-center gap-3 text-emerald-400">
            <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100">
                Key Achievements
              </h3>
              <span className="text-[10px] text-slate-500 uppercase font-mono">
                Historical Milestones
              </span>
            </div>
          </div>

          <ul className="space-y-2 pt-1">
            {mission.achievements.map((ach, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5" />
                <span>{ach}</span>
              </li>
            ))}
          </ul>
        </div>
      </GlassCard>

      {/* Scientific Payload & Crew Manifest */}
      <GlassCard glow="cyan" className="p-6 space-y-6">
        {/* Payload */}
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-cyan-400">
            <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100">
                Scientific Payload
              </h3>
              <span className="text-[10px] text-slate-500 uppercase font-mono">
                Sensors &amp; Instrumentation
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            Primary experimental packages and observational instrument suites carried on the flight:
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {mission.scientificPayload.map((inst, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.04] border border-white/10 text-slate-200"
              >
                {inst}
              </span>
            ))}
          </div>
        </div>

        {/* Crew (if crewed) */}
        {mission.crew && (
          <div className="space-y-3 pt-4 border-t border-white/[0.08]">
            <div className="flex items-center gap-3 text-cyan-300">
              <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-100">
                  Crew Manifest
                </h3>
                <span className="text-[10px] text-slate-500 uppercase font-mono">
                  Flight Crew Roster
                </span>
              </div>
            </div>

            <ul className="space-y-2 pt-1">
              {mission.crew.map((member, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-2.5 text-xs text-slate-200 font-mono"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                  <span>{member}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* References */}
        <div className="space-y-2 pt-4 border-t border-white/[0.08]">
          <span className="text-[10px] text-slate-400 font-mono uppercase block">
            Official Mission Archives
          </span>
          <div className="space-y-1">
            {mission.sourceReferences.map((ref, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 text-[11px] text-slate-400 font-mono"
              >
                <ExternalLink className="w-3 h-3 text-cyan-400 shrink-0" />
                <span className="truncate">{ref}</span>
              </div>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* Verified Astronautical Highlights */}
      <GlassCard glow="purple" className="p-6 space-y-4">
        <div className="flex items-center gap-3 text-purple-400">
          <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-100">
              Expedition Highlights
            </h3>
            <span className="text-[10px] text-slate-500 uppercase font-mono">
              Notable Flight Records
            </span>
          </div>
        </div>

        <ul className="space-y-3 pt-1">
          {mission.interestingFacts.map((fact, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0 mt-1.5" />
              <span>{fact}</span>
            </li>
          ))}
        </ul>
      </GlassCard>
    </div>
  );
}

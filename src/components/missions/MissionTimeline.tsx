import { MissionMilestone } from "@/types";
import { GlassCard } from "@/components/ui/GlassCard";
import { Clock, CheckCircle2 } from "lucide-react";

interface MissionTimelineProps {
  milestones: MissionMilestone[];
}

export function MissionTimeline({ milestones }: MissionTimelineProps) {
  return (
    <GlassCard glow="purple" className="p-6 sm:p-8 space-y-6">
      <div className="flex items-center gap-3 text-purple-400">
        <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20">
          <Clock className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-100">
            Mission Timeline &amp; Flight Milestones
          </h3>
          <span className="text-[10px] text-slate-500 uppercase font-mono">
            Chronological Flight Profile
          </span>
        </div>
      </div>

      <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-2 sm:before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-purple-500 before:via-indigo-500 before:to-cyan-500">
        {milestones.map((milestone, idx) => (
          <div key={idx} className="relative group">
            {/* Timeline Node Dot */}
            <div className="absolute -left-6 sm:-left-8 top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-purple-400 group-hover:border-cyan-400 group-hover:scale-125 transition-all flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400 group-hover:bg-cyan-400" />
            </div>

            {/* Milestone Card */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.04] transition-all space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/20">
                  {milestone.date}
                </span>
                <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Milestone #{idx + 1}
                </span>
              </div>

              <h4 className="text-sm sm:text-base font-bold text-slate-100">
                {milestone.title}
              </h4>

              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {milestone.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}

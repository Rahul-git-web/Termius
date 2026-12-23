import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Rocket, Footprints, Clock, ShieldCheck } from "lucide-react";
import { AstronautData } from "@/types";
import { GlassCard } from "@/components/ui/GlassCard";

interface AstronautCardProps {
  astronaut: AstronautData;
}

export function AstronautCard({ astronaut }: AstronautCardProps) {
  const isCosmonaut = astronaut.title === "Cosmonaut";

  const getStatusColor = (status: AstronautData["status"]) => {
    switch (status) {
      case "Active":
        return "border-emerald-500/30 bg-emerald-500/10 text-emerald-300";
      case "Historical":
        return "border-cyan-500/30 bg-cyan-500/10 text-cyan-300";
      case "Deceased":
        return "border-slate-600/40 bg-slate-800/30 text-slate-400";
    }
  };

  const getAgencyBadgeColor = (agencyCategory: AstronautData["agencyCategory"]) => {
    switch (agencyCategory) {
      case "NASA":
        return "border-blue-500/30 bg-blue-500/10 text-blue-300";
      case "Soviet / Roscosmos":
        return "border-red-500/30 bg-red-500/10 text-red-300";
      case "ISRO":
        return "border-amber-500/30 bg-amber-500/10 text-amber-300";
      case "CSA":
        return "border-rose-500/30 bg-rose-300/10 text-rose-300";
      case "Commercial":
        return "border-purple-500/30 bg-purple-500/10 text-purple-300";
      default:
        return "border-cyan-500/30 bg-cyan-500/10 text-cyan-300";
    }
  };

  return (
    <GlassCard hoverEffect glow="cyan" className="flex flex-col justify-between h-full p-5 sm:p-6 group">
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span
              className={`rounded-md border px-2.5 py-0.5 text-[11px] font-mono font-medium uppercase tracking-wider ${getAgencyBadgeColor(
                astronaut.agencyCategory
              )}`}
            >
              {astronaut.agency}
            </span>
            <span
              className={`rounded-md border px-2 py-0.5 text-[11px] font-mono ${
                isCosmonaut ? "border-red-500/20 text-red-400" : "border-indigo-500/20 text-indigo-300"
              }`}
            >
              {astronaut.title}
            </span>
          </div>

          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-mono font-medium ${getStatusColor(
              astronaut.status
            )}`}
          >
            {astronaut.status === "Active" && (
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
              </span>
            )}
            {astronaut.status}
          </span>
        </div>

        {/* Portrait & Identity */}
        <div className="flex items-center gap-4 mb-4">
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-indigo-500/30 bg-slate-900/80 p-1 shadow-lg shadow-indigo-950/40 group-hover:border-cyan-400/50 transition-colors">
            <Image
              src={astronaut.portraitPath}
              alt={astronaut.name}
              width={80}
              height={80}
              className="h-full w-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-100 group-hover:text-cyan-300 transition-colors line-clamp-1">
              {astronaut.name}
            </h2>
            <div className="mt-1 flex items-center gap-2 text-xs text-slate-400 font-mono">
              <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
              <span>{astronaut.nationality}</span>
            </div>
            <p className="mt-1 text-xs text-slate-400 line-clamp-1">{astronaut.role}</p>
          </div>
        </div>

        {/* Bio Excerpt */}
        <p className="text-xs text-slate-300/90 leading-relaxed line-clamp-3 mb-4">
          {astronaut.careerSummary}
        </p>

        {/* Flight Statistics Row */}
        <div className="grid grid-cols-3 gap-2 border-t border-slate-800/80 pt-3 text-center mb-4">
          <div className="rounded-lg bg-slate-900/50 p-2 border border-slate-800/40">
            <div className="flex items-center justify-center gap-1 text-[10px] font-mono text-slate-400">
              <Rocket className="h-3 w-3 text-cyan-400" />
              <span>FLIGHTS</span>
            </div>
            <span className="text-sm font-bold font-mono text-slate-100">
              {astronaut.spaceflightCount}
            </span>
          </div>

          <div className="rounded-lg bg-slate-900/50 p-2 border border-slate-800/40">
            <div className="flex items-center justify-center gap-1 text-[10px] font-mono text-slate-400">
              <Footprints className="h-3 w-3 text-purple-400" />
              <span>EVAs</span>
            </div>
            <span className="text-sm font-bold font-mono text-slate-100">
              {astronaut.spacewalkCount ?? 0}
            </span>
          </div>

          <div className="rounded-lg bg-slate-900/50 p-2 border border-slate-800/40">
            <div className="flex items-center justify-center gap-1 text-[10px] font-mono text-slate-400">
              <Clock className="h-3 w-3 text-amber-400" />
              <span>TIME</span>
            </div>
            <span className="text-[11px] font-bold font-mono text-slate-200 line-clamp-1" title={astronaut.totalTimeInSpace}>
              {astronaut.totalTimeInSpace.split("(")[0].trim().replace("cumulative through Expeditions 14/15, 32/33, and 71/72", "").split(",")[0]}
            </span>
          </div>
        </div>
      </div>

      {/* Action Link */}
      <Link
        href={`/astronauts/${astronaut.slug}`}
        className="mt-2 inline-flex items-center justify-between w-full rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2 text-xs font-semibold text-cyan-400 hover:border-cyan-500/40 hover:bg-cyan-950/20 hover:text-cyan-300 transition-all group/btn"
      >
        <span>Examine Astronaut Dossier</span>
        <ArrowRight className="h-3.5 w-3.5 group-hover/btn:translate-x-1 transition-transform" />
      </Link>
    </GlassCard>
  );
}

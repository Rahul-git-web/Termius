import Link from "next/link";
import { ArrowRight, Rocket, Compass, Radio } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { getAllMissions } from "@/data/missions";

export function FeaturedMissions() {
  const allMissions = getAllMissions();
  // Curate 3 prominent missions representing Historic, Active, and Planned eras from the single source of truth
  const featuredSlugs = ["apollo-11", "james-webb-space-telescope", "artemis-ii"];
  const featuredMissions = featuredSlugs
    .map((slug) => allMissions.find((m) => m.slug === slug))
    .filter((m): m is NonNullable<typeof m> => m !== undefined);

  const getMissionIcon = (slug: string) => {
    switch (slug) {
      case "apollo-11":
        return <Rocket className="w-5 h-5 text-purple-400" />;
      case "james-webb-space-telescope":
        return <Compass className="w-5 h-5 text-amber-400" />;
      case "artemis-ii":
        return <Radio className="w-5 h-5 text-cyan-400" />;
      default:
        return <Rocket className="w-5 h-5 text-purple-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case "Completed":
        return "bg-indigo-500/10 text-indigo-300 border-indigo-500/20";
      case "Planned":
        return "bg-amber-500/10 text-amber-300 border-amber-500/20";
      default:
        return "bg-purple-500/10 text-purple-300 border-purple-500/20";
    }
  };

  return (
    <section className="w-full space-y-8 my-8 sm:my-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <SectionHeading
          badge="EXPEDITIONS"
          title="Featured Space Missions"
          description="Landmark expeditions, active scientific exploration programs, and reusable orbital launch systems."
        />
        <Link
          href="/missions"
          className="inline-flex items-center gap-2 text-sm font-semibold text-purple-400 hover:text-purple-300 transition-colors shrink-0 group"
        >
          <span>All Missions</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {featuredMissions.map((mission) => (
          <GlassCard
            key={mission.id}
            hoverEffect
            glow="purple"
            className="flex flex-col justify-between p-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10">
                  {getMissionIcon(mission.slug)}
                </div>
                <span
                  className={`text-[10px] font-mono uppercase px-2.5 py-1 rounded-md border ${getStatusBadge(mission.status)}`}
                >
                  {mission.status}
                </span>
              </div>

              <div>
                <span className="text-xs font-mono uppercase text-slate-400">
                  {mission.agency}
                </span>
                <h3 className="text-xl font-bold text-slate-100 mt-1">
                  {mission.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed line-clamp-3">
                  {mission.description}
                </p>
              </div>

              <div className="pt-2 text-xs font-mono text-slate-500 border-t border-white/[0.06] space-y-1">
                <div className="flex items-center justify-between">
                  <span>Target:</span>
                  <span className="text-slate-300 font-semibold">{mission.destination.split("(")[0].trim()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Vehicle:</span>
                  <span className="text-slate-400">{mission.launchVehicle.split("(")[0].trim()}</span>
                </div>
              </div>
            </div>

            <Link
              href={`/missions/${mission.slug}`}
              className="inline-flex items-center gap-2 mt-6 text-xs sm:text-sm font-semibold text-purple-400 hover:text-purple-300 transition-colors group"
            >
              <span>Examine Mission File</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

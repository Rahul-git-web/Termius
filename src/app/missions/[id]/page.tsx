import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Rocket, Compass } from "lucide-react";
import { getMissionBySlug, getAllMissions } from "@/data/missions";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { MissionStats } from "@/components/missions/MissionStats";
import { MissionTimeline } from "@/components/missions/MissionTimeline";
import { MissionFacts } from "@/components/missions/MissionFacts";

interface MissionPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const missions = getAllMissions();
  return missions.map((mission) => ({
    id: mission.slug,
  }));
}

export async function generateMetadata({
  params,
}: MissionPageProps): Promise<Metadata> {
  const { id } = await params;
  const mission = getMissionBySlug(id);

  if (!mission) {
    return {
      title: "Mission Not Found",
      description: "The requested space mission could not be located in the flight registry.",
    };
  }

  return {
    title: `${mission.name} – Mission Dossier`,
    description: mission.description,
  };
}

async function MissionDetailContent({ params }: MissionPageProps) {
  const { id } = await params;
  const mission = getMissionBySlug(id);

  if (!mission) {
    notFound();
  }

  const allMissions = getAllMissions();
  const currentIndex = allMissions.findIndex((m) => m.slug === mission.slug);
  const prevMission = currentIndex > 0 ? allMissions[currentIndex - 1] : null;
  const nextMission =
    currentIndex < allMissions.length - 1 ? allMissions[currentIndex + 1] : null;

  const statusStyles = {
    Active: {
      badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/25",
      dot: "bg-emerald-400 animate-ping",
    },
    Completed: {
      badge: "bg-indigo-500/10 text-indigo-300 border-indigo-500/25",
      dot: "bg-indigo-400",
    },
    Planned: {
      badge: "bg-amber-500/10 text-amber-300 border-amber-500/25",
      dot: "bg-amber-400",
    },
    Failed: {
      badge: "bg-rose-500/10 text-rose-300 border-rose-500/25",
      dot: "bg-rose-400",
    },
  };

  const statusConfig = statusStyles[mission.status] || statusStyles.Completed;

  return (
    <div className="space-y-10">
      {/* Page Header & Navigation */}
      <PageHeader
        badge={`EXPEDITION FLIGHT LOG • REGISTRY #${currentIndex + 1}`}
        title={mission.name}
        description={mission.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Missions", href: "/missions" },
          { label: mission.name },
        ]}
        action={
          <Button
            href="/missions"
            variant="secondary"
            size="sm"
            icon={<ArrowLeft className="w-4 h-4" />}
            iconPosition="left"
          >
            All Missions
          </Button>
        }
      />

      {/* Visual Spacecraft & Mission Hero Showcase */}
      <GlassCard glow="purple" className="p-6 sm:p-10 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Spacecraft Simulation Canvas */}
          <div className="lg:col-span-5 flex items-center justify-center py-6">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center rounded-2xl bg-black/40 border border-white/[0.08] p-4 overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.18),transparent_70%)] animate-pulse" />

              {/* Specific Spacecraft Simulations */}
              {mission.slug.includes("apollo") || mission.slug.includes("artemis") ? (
                /* Lunar Surface Lander & Command Module */
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="absolute -bottom-10 w-72 h-28 rounded-[50%] bg-[#334155]/70 border-t border-slate-400/40" />
                  <div className="relative w-24 h-20 bg-gradient-to-t from-amber-600 via-amber-400 to-white rounded-lg shadow-[0_0_30px_rgba(245,158,11,0.6)] flex items-center justify-center">
                    <div className="w-14 h-12 bg-slate-900 rounded-md border border-amber-300" />
                    <div className="absolute -bottom-3 -left-4 w-6 h-1 bg-slate-300 rotate-45" />
                    <div className="absolute -bottom-3 -right-4 w-6 h-1 bg-slate-300 -rotate-45" />
                  </div>
                  <div className="absolute top-4 right-8 w-10 h-10 rounded-full bg-gradient-to-tr from-blue-700 via-cyan-500 to-emerald-400 shadow-[0_0_18px_rgba(56,189,248,0.7)]" />
                </div>
              ) : mission.slug.includes("voyager") || mission.slug.includes("new-horizons") ? (
                /* Interstellar Deep Space Probe */
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="absolute w-56 h-0.5 bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent rotate-[-20deg]" />
                  <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-slate-700 via-amber-200 to-white shadow-[0_0_35px_rgba(250,204,21,0.6)] flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-slate-900 border-2 border-amber-300" />
                  </div>
                  <div className="absolute w-36 h-2 bg-slate-400 rotate-45 translate-x-6 translate-y-4" />
                </div>
              ) : mission.slug.includes("webb") ? (
                /* JWST Primary Mirror Array */
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="w-32 h-32 rounded-3xl bg-gradient-to-tr from-amber-600 via-yellow-400 to-amber-200 rotate-12 shadow-[0_0_40px_rgba(245,158,11,0.9)] flex items-center justify-center border-2 border-amber-300">
                    <div className="w-16 h-16 rounded-xl bg-black/60 border border-yellow-200 flex items-center justify-center">
                      <div className="w-6 h-6 rounded-full bg-white shadow-[0_0_15px_white]" />
                    </div>
                  </div>
                  <div className="absolute -bottom-2 w-56 h-8 bg-gradient-to-r from-purple-500/40 via-indigo-400/60 to-purple-500/40 rounded-full blur-[1px]" />
                </div>
              ) : mission.slug.includes("hubble") ? (
                /* Hubble Space Telescope */
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="absolute w-56 h-10 bg-gradient-to-r from-cyan-500/40 via-sky-300/60 to-cyan-500/40 rounded border border-cyan-400/40" />
                  <div className="relative w-16 h-28 bg-gradient-to-b from-slate-200 via-slate-400 to-slate-700 rounded-lg shadow-[0_0_30px_rgba(56,189,248,0.6)] border border-white/60 flex items-center justify-center">
                    <div className="w-10 h-3 bg-black rounded-full" />
                  </div>
                </div>
              ) : mission.slug.includes("station") ? (
                /* ISS Space Station */
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="absolute w-56 h-5 bg-gradient-to-r from-amber-400/60 via-slate-200 to-amber-400/60 rounded-sm" />
                  <div className="absolute -top-4 left-6 w-12 h-20 bg-blue-950/90 border border-blue-400/50 rounded-sm" />
                  <div className="absolute -top-4 right-6 w-12 h-20 bg-blue-950/90 border border-blue-400/50 rounded-sm" />
                  <div className="relative w-18 h-10 bg-white rounded-md shadow-[0_0_25px_white] border border-slate-300" />
                </div>
              ) : mission.slug.includes("chandrayaan") ? (
                /* Chandrayaan-3 Vikram Lander */
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="absolute -bottom-10 w-72 h-28 rounded-[50%] bg-[#1e293b]/85 border-t border-cyan-400/40" />
                  <div className="relative w-22 h-18 bg-gradient-to-t from-slate-800 via-slate-200 to-white rounded-lg shadow-[0_0_30px_rgba(13,148,136,0.6)] border border-teal-400/50 flex items-center justify-center">
                    <div className="w-14 h-3 bg-gradient-to-r from-orange-500 via-white to-green-600 rounded-sm" />
                  </div>
                </div>
              ) : (
                /* Mars Rover */
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="absolute -bottom-10 w-72 h-28 rounded-[50%] bg-[#7c2d12]/85 border-t border-orange-500/50" />
                  <div className="relative w-24 h-14 bg-slate-300 rounded shadow-[0_0_25px_rgba(234,88,12,0.7)] flex items-center justify-center">
                    <div className="absolute -top-8 left-4 w-2 h-8 bg-slate-400" />
                    <div className="absolute -top-10 left-2 w-6 h-4 bg-black border border-orange-400 rounded-xs" />
                    <div className="absolute -bottom-3 -left-3 w-5 h-5 rounded-full bg-slate-900 border border-slate-500" />
                    <div className="absolute -bottom-3 left-9 w-5 h-5 rounded-full bg-slate-900 border border-slate-500" />
                    <div className="absolute -bottom-3 -right-3 w-5 h-5 rounded-full bg-slate-900 border border-slate-500" />
                  </div>
                </div>
              )}

              <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 border border-white/10 text-[9px] font-mono text-slate-400">
                CSS Flight Simulation
              </div>
            </div>
          </div>

          {/* Key Primary Metadata */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`text-xs font-mono uppercase px-3 py-1 rounded-full border flex items-center gap-1.5 ${statusConfig.badge}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${statusConfig.dot}`} />
                <span>{mission.status}</span>
              </span>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-slate-300">
                {mission.agency}
              </span>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-slate-300">
                {mission.missionType}
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-baseline gap-3">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {mission.name}
                </h2>
                {mission.alternateName && (
                  <span className="text-sm font-mono text-purple-300">
                    ({mission.alternateName})
                  </span>
                )}
              </div>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
                {mission.description}
              </p>
            </div>

            {/* Quick summary cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                <span className="text-[10px] text-slate-400 font-mono uppercase block">
                  Launch Date
                </span>
                <span
                  className="text-sm sm:text-base font-bold text-cyan-400 font-mono truncate block"
                  title={mission.launchDate}
                >
                  {mission.launchDate.split(",")[0]}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                <span className="text-[10px] text-slate-400 font-mono uppercase block">
                  Rocket Class
                </span>
                <span
                  className="text-sm sm:text-base font-bold text-white font-mono truncate block"
                  title={mission.launchVehicle}
                >
                  {mission.launchVehicle.split("(")[0].trim()}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                <span className="text-[10px] text-slate-400 font-mono uppercase block">
                  Target Destination
                </span>
                <span
                  className="text-sm sm:text-base font-bold text-purple-400 font-mono truncate block"
                  title={mission.destination}
                >
                  {mission.destination.split("(")[0].trim()}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                <span className="text-[10px] text-slate-400 font-mono uppercase block">
                  Flight Crew
                </span>
                <span className="text-sm sm:text-base font-bold text-amber-400 font-mono truncate block">
                  {mission.crew ? `${mission.crew.length} Astronauts` : "Robotic"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Complete Flight Telemetry Matrix */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-purple-400">
          <Rocket className="w-4 h-4" />
          <h2 className="text-lg font-bold text-white tracking-wide uppercase font-mono text-sm">
            Flight Telemetry &amp; Launch Architecture
          </h2>
        </div>
        <MissionStats mission={mission} />
      </section>

      {/* Mission Timeline & Milestones */}
      <section className="space-y-4">
        <MissionTimeline milestones={mission.keyMilestones} />
      </section>

      {/* Objectives, Achievements, Payload, and Facts */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-indigo-400">
          <Compass className="w-4 h-4" />
          <h2 className="text-lg font-bold text-white tracking-wide uppercase font-mono text-sm">
            Mission Science, Payload &amp; Historical Archives
          </h2>
        </div>
        <MissionFacts mission={mission} />
      </section>

      {/* Adjacent Mission Navigation */}
      <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
        {prevMission ? (
          <Link
            href={`/missions/${prevMission.slug}`}
            className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.05] hover:border-white/15 transition-all w-full sm:w-auto"
          >
            <ArrowLeft className="w-4 h-4 text-purple-400" />
            <div className="text-left">
              <span className="text-[10px] text-slate-500 font-mono uppercase block">
                Previous Expedition
              </span>
              <span className="text-sm font-semibold text-white">
                {prevMission.name} ({prevMission.agency})
              </span>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextMission && (
          <Link
            href={`/missions/${nextMission.slug}`}
            className="flex items-center justify-end gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.05] hover:border-white/15 transition-all w-full sm:w-auto text-right"
          >
            <div>
              <span className="text-[10px] text-slate-500 font-mono uppercase block">
                Next Expedition
              </span>
              <span className="text-sm font-semibold text-white">
                {nextMission.name} ({nextMission.agency})
              </span>
            </div>
            <ArrowRight className="w-4 h-4 text-purple-400" />
          </Link>
        )}
      </div>
    </div>
  );
}

export default function MissionDetailPage({ params }: MissionPageProps) {
  return (
    <PageContainer>
      <Suspense
        fallback={
          <div className="py-24 text-center space-y-4">
            <div className="w-8 h-8 mx-auto border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-slate-400 font-mono">
              Synchronizing mission flight records and telemetry manifest...
            </p>
          </div>
        }
      >
        <MissionDetailContent params={params} />
      </Suspense>
    </PageContainer>
  );
}

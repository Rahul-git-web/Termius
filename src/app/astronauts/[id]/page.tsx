import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Compass, ShieldCheck } from "lucide-react";
import { getAstronautBySlug, getAllAstronauts } from "@/data/astronauts";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { AstronautStats } from "@/components/astronauts/AstronautStats";
import { AstronautBiography } from "@/components/astronauts/AstronautBiography";
import { AstronautMissions } from "@/components/astronauts/AstronautMissions";

interface AstronautPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const astronauts = getAllAstronauts();
  return astronauts.map((astronaut) => ({
    id: astronaut.slug,
  }));
}

export async function generateMetadata({
  params,
}: AstronautPageProps): Promise<Metadata> {
  const { id } = await params;
  const astronaut = getAstronautBySlug(id);

  if (!astronaut) {
    return {
      title: "Astronaut Not Found",
      description: "The requested astronaut profile could not be located in the crew flight registry.",
    };
  }

  return {
    title: `${astronaut.name} – Astronaut Profile`,
    description: astronaut.careerSummary,
  };
}

async function AstronautDetailContent({ params }: AstronautPageProps) {
  const { id } = await params;
  const astronaut = getAstronautBySlug(id);

  if (!astronaut) {
    notFound();
  }

  const allAstronauts = getAllAstronauts();
  const currentIndex = allAstronauts.findIndex((a) => a.slug === astronaut.slug);
  const prevAstronaut = currentIndex > 0 ? allAstronauts[currentIndex - 1] : null;
  const nextAstronaut =
    currentIndex < allAstronauts.length - 1 ? allAstronauts[currentIndex + 1] : null;

  const isCosmonaut = astronaut.title === "Cosmonaut";

  const getStatusBadge = (status: typeof astronaut.status) => {
    switch (status) {
      case "Active":
        return {
          className: "dark:border-emerald-500/30 border-emerald-200 dark:bg-emerald-500/10 bg-emerald-50 dark:text-emerald-300 text-emerald-700",
          ping: true,
        };
      case "Historical":
        return {
          className: "dark:border-cyan-500/30 border-cyan-200 dark:bg-cyan-500/10 bg-cyan-50 dark:text-cyan-300 text-cyan-700",
          ping: false,
        };
      case "Deceased":
        return {
          className: "dark:border-slate-600/40 border-slate-300 dark:bg-slate-800/30 bg-slate-100 dark:text-slate-400 text-slate-600",
          ping: false,
        };
    }
  };

  const statusConfig = getStatusBadge(astronaut.status);

  return (
    <div className="space-y-10">
      {/* Page Header & Navigation */}
      <PageHeader
        badge={`CREW FLIGHT MANIFEST • REGISTRY #${currentIndex + 1}`}
        title={astronaut.name}
        description={astronaut.careerSummary}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Astronauts", href: "/astronauts" },
          { label: astronaut.name },
        ]}
        action={
          <Button
            href="/astronauts"
            variant="secondary"
            size="sm"
            icon={<ArrowLeft className="w-4 h-4" />}
            iconPosition="left"
          >
            All Astronauts
          </Button>
        }
      />

      {/* Hero Showcase Card */}
      <GlassCard glow="cyan" className="p-6 sm:p-8 md:p-10 relative overflow-hidden">
        {/* Subtle background ambient gradients */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Portrait Column */}
          <div className="md:col-span-4 flex flex-col items-center justify-center">
            <div className="relative h-48 w-48 sm:h-56 sm:w-56 overflow-hidden rounded-3xl border-2 dark:border-indigo-500/30 border-indigo-200 dark:bg-slate-950/90 bg-slate-100 p-2 shadow-xl dark:shadow-indigo-950/60 shadow-indigo-100">
              <Image
                src={astronaut.portraitPath}
                alt={astronaut.name}
                width={220}
                height={220}
                priority
                className="h-full w-full rounded-2xl object-cover"
              />
              <div className="absolute inset-0 rounded-3xl ring-1 ring-inset dark:ring-white/10 ring-slate-900/5" />
            </div>

            <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-mono dark:text-slate-400 text-slate-600">
              <Compass className="h-3.5 w-3.5 dark:text-cyan-400 text-cyan-600" />
              <span>Official Astronautical Archive Vector</span>
            </div>
          </div>

          {/* Dossier Information Column */}
          <div className="md:col-span-8 space-y-5">
            {/* Badges Bar */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border dark:border-cyan-500/30 border-cyan-200 dark:bg-cyan-500/10 bg-cyan-50 px-3 py-1 text-xs font-mono font-bold dark:text-cyan-300 text-cyan-700">
                {astronaut.agency}
              </span>
              <span
                className={`rounded-md border px-2.5 py-1 text-xs font-mono font-semibold ${
                  isCosmonaut
                    ? "dark:border-red-500/30 border-red-200 dark:bg-red-500/10 bg-red-50 dark:text-red-300 text-red-700"
                    : "dark:border-indigo-500/30 border-indigo-200 dark:bg-indigo-500/10 bg-indigo-50 dark:text-indigo-300 text-indigo-700"
                }`}
              >
                {astronaut.title}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-mono font-medium ${statusConfig.className}`}
              >
                {statusConfig.ping && (
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                )}
                <span>{astronaut.status} Status</span>
              </span>
              {astronaut.alternateName && (
                <span className="text-xs font-mono dark:text-slate-400 text-slate-600 hidden sm:inline">
                  ({astronaut.alternateName})
                </span>
              )}
            </div>

            {/* Title & Role */}
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold dark:text-slate-100 text-slate-900">
                {astronaut.name}
              </h1>
              <div className="mt-2 flex items-center gap-2 text-sm dark:text-cyan-300 text-indigo-700 font-mono">
                <ShieldCheck className="h-4 w-4 dark:text-cyan-400 text-indigo-600" />
                <span>{astronaut.nationality}</span>
                <span className="dark:text-slate-600 text-slate-400">•</span>
                <span className="dark:text-slate-300 text-slate-700">{astronaut.role}</span>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="rounded-xl border dark:border-slate-800 border-slate-200 dark:bg-slate-900/60 bg-slate-50 p-3">
                <span className="text-[10px] font-mono uppercase dark:text-slate-400 text-slate-500 block">Spaceflights</span>
                <span className="text-lg font-bold font-mono dark:text-slate-100 text-slate-900">
                  {astronaut.spaceflightCount} Flights
                </span>
              </div>

              <div className="rounded-xl border dark:border-slate-800 border-slate-200 dark:bg-slate-900/60 bg-slate-50 p-3">
                <span className="text-[10px] font-mono uppercase dark:text-slate-400 text-slate-500 block">Spacewalks (EVAs)</span>
                <span className="text-lg font-bold font-mono dark:text-purple-300 text-purple-700">
                  {astronaut.spacewalkCount ?? 0} EVAs
                </span>
              </div>

              <div className="rounded-xl border dark:border-slate-800 border-slate-200 dark:bg-slate-900/60 bg-slate-50 p-3">
                <span className="text-[10px] font-mono uppercase dark:text-slate-400 text-slate-500 block">Total Space Time</span>
                <span className="text-base font-bold font-mono dark:text-amber-300 text-amber-700 line-clamp-1" title={astronaut.totalTimeInSpace}>
                  {astronaut.totalTimeInSpace.split("(")[0].trim().split(",")[0]}
                </span>
              </div>

              <div className="rounded-xl border dark:border-slate-800 border-slate-200 dark:bg-slate-900/60 bg-slate-50 p-3">
                <span className="text-[10px] font-mono uppercase dark:text-slate-400 text-slate-500 block">Selection Year</span>
                <span className="text-lg font-bold font-mono dark:text-cyan-300 text-cyan-700">
                  {astronaut.selectionYear ? `Class of ${astronaut.selectionYear}` : "Pioneer"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* 8-Point Telemetry Specifications */}
      <AstronautStats astronaut={astronaut} />

      {/* Missions Participation Manifest (Linked to /missions where present) */}
      <AstronautMissions missions={astronaut.missions} astronautName={astronaut.name} />

      {/* Comprehensive Biographical Chronicle & Citations */}
      <AstronautBiography astronaut={astronaut} />

      {/* Adjacent Astronaut Pagination */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t dark:border-slate-800 border-slate-200 pt-8">
        {prevAstronaut ? (
          <Link
            href={`/astronauts/${prevAstronaut.slug}`}
            className="flex items-center gap-3 rounded-xl border dark:border-slate-800 border-slate-200 dark:bg-slate-900/40 bg-white px-4 py-3 text-sm dark:text-slate-300 text-slate-700 hover:dark:border-cyan-500/30 hover:border-indigo-300 hover:dark:bg-slate-900/80 hover:bg-indigo-50/40 hover:dark:text-white hover:text-slate-900 transition-all w-full sm:w-auto shadow-sm"
          >
            <ArrowLeft className="h-4 w-4 dark:text-cyan-400 text-indigo-600" />
            <div className="text-left">
              <span className="text-[10px] font-mono dark:text-slate-500 text-slate-500 uppercase block">Previous Profile</span>
              <span className="font-semibold">{prevAstronaut.name}</span>
            </div>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        <Button href="/astronauts" variant="secondary" size="sm">
          Return to All Astronauts
        </Button>

        {nextAstronaut ? (
          <Link
            href={`/astronauts/${nextAstronaut.slug}`}
            className="flex items-center justify-end gap-3 rounded-xl border dark:border-slate-800 border-slate-200 dark:bg-slate-900/40 bg-white px-4 py-3 text-sm dark:text-slate-300 text-slate-700 hover:dark:border-cyan-500/30 hover:border-indigo-300 hover:dark:bg-slate-900/80 hover:bg-indigo-50/40 hover:dark:text-white hover:text-slate-900 transition-all w-full sm:w-auto shadow-sm"
          >
            <div className="text-right">
              <span className="text-[10px] font-mono dark:text-slate-500 text-slate-500 uppercase block">Next Profile</span>
              <span className="font-semibold">{nextAstronaut.name}</span>
            </div>
            <ArrowRight className="h-4 w-4 dark:text-cyan-400 text-indigo-600" />
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}
      </div>
    </div>
  );
}

export default function AstronautDetailPage({ params }: AstronautPageProps) {
  return (
    <PageContainer>
      <Suspense
        fallback={
          <div className="p-16 text-center dark:text-slate-400 text-slate-600 font-mono">
            Accessing astronaut service dossier and flight records...
          </div>
        }
      >
        <AstronautDetailContent params={params} />
      </Suspense>
    </PageContainer>
  );
}

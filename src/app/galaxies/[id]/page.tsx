import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Orbit, Telescope } from "lucide-react";
import { getGalaxyBySlug, getAllGalaxies } from "@/data/galaxies";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { GalaxyStats } from "@/components/galaxies/GalaxyStats";
import { GalaxyFacts } from "@/components/galaxies/GalaxyFacts";

interface GalaxyPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const galaxies = getAllGalaxies();
  return galaxies.map((galaxy) => ({
    id: galaxy.slug,
  }));
}

export async function generateMetadata({
  params,
}: GalaxyPageProps): Promise<Metadata> {
  const { id } = await params;
  const galaxy = getGalaxyBySlug(id);

  if (!galaxy) {
    return {
      title: "Galaxy Not Found",
      description: "The requested extragalactic system could not be located in the astronomical catalog.",
    };
  }

  return {
    title: `${galaxy.name} – Extragalactic Dossier`,
    description: galaxy.description,
  };
}

async function GalaxyDetailContent({ params }: GalaxyPageProps) {
  const { id } = await params;
  const galaxy = getGalaxyBySlug(id);

  if (!galaxy) {
    notFound();
  }

  const allGalaxies = getAllGalaxies();
  const currentIndex = allGalaxies.findIndex((g) => g.slug === galaxy.slug);
  const prevGalaxy = currentIndex > 0 ? allGalaxies[currentIndex - 1] : null;
  const nextGalaxy =
    currentIndex < allGalaxies.length - 1 ? allGalaxies[currentIndex + 1] : null;

  const typeBadgeStyles = {
    "Barred Spiral": "bg-indigo-500/10 text-indigo-300 border-indigo-500/25",
    "Grand Design Spiral": "bg-cyan-500/10 text-cyan-300 border-cyan-500/25",
    Spiral: "bg-teal-500/10 text-teal-300 border-teal-500/25",
    Elliptical: "bg-amber-500/10 text-amber-300 border-amber-500/25",
    Lenticular: "bg-orange-500/10 text-orange-300 border-orange-500/25",
    Irregular: "bg-fuchsia-500/10 text-fuchsia-300 border-fuchsia-500/25",
  };

  return (
    <div className="space-y-10">
      {/* Header and Back Action */}
      <PageHeader
        badge={`EXTRAGALACTIC ARCHIVE • CATALOG #${currentIndex + 1}`}
        title={galaxy.name}
        description={galaxy.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Galaxies", href: "/galaxies" },
          { label: galaxy.name },
        ]}
        action={
          <Button
            href="/galaxies"
            variant="secondary"
            size="sm"
            icon={<ArrowLeft className="w-4 h-4" />}
            iconPosition="left"
          >
            All Galaxies
          </Button>
        }
      />

      {/* Hero Visual Simulation Showcase */}
      <GlassCard glow="indigo" className="p-6 sm:p-10 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Galaxy Visual Simulation Canvas */}
          <div className="lg:col-span-5 flex items-center justify-center py-6">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center rounded-2xl bg-black/40 border border-white/[0.08] p-4 overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.2),transparent_70%)] animate-pulse" />

              {/* Specific Visual Renderings */}
              {galaxy.slug === "sombrero" ? (
                /* Sombrero edge-on bulge & dust lane */
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="w-48 h-24 rounded-[50%] bg-gradient-to-t from-amber-200/90 via-amber-400/80 to-transparent blur-[2px] shadow-[0_0_45px_rgba(245,158,11,0.7)]" />
                  <div className="absolute w-56 h-3 bg-[#030712] rounded-full shadow-[0_0_12px_rgba(0,0,0,1)]" />
                  <div className="absolute w-60 h-1 bg-amber-900/60" />
                </div>
              ) : galaxy.slug === "messier-87" ? (
                /* M87 Giant Elliptical with Relativistic Jet */
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="w-48 h-48 rounded-full bg-gradient-to-r from-red-600/30 via-orange-400/60 to-yellow-200/90 blur-lg shadow-[0_0_60px_rgba(239,68,68,0.6)]" />
                  <div className="w-16 h-16 rounded-full bg-white shadow-[0_0_30px_rgba(255,255,255,1)]" />
                  {/* Relativistic Jet */}
                  <div className="absolute w-44 h-1.5 bg-gradient-to-r from-cyan-400 via-sky-300 to-transparent rotate-[-35deg] translate-x-20 translate-y--6 shadow-[0_0_20px_rgba(56,189,248,1)]" />
                </div>
              ) : galaxy.galaxyType === "Barred Spiral" ? (
                /* Barred Spiral */
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="absolute w-56 h-56 rounded-full border-2 border-dashed border-indigo-400/30 animate-[spin_40s_linear_infinite]" />
                  <div className="absolute w-44 h-44 rounded-full border border-cyan-400/40 rotate-45" />
                  <div className="w-36 h-8 rounded-full bg-gradient-to-r from-indigo-500/70 via-white to-indigo-500/70 blur-[1px] rotate-[-25deg] shadow-[0_0_30px_rgba(99,102,241,0.8)]" />
                  <div className="absolute w-12 h-12 rounded-full bg-white blur-[1px] shadow-[0_0_35px_rgba(255,255,255,1)]" />
                </div>
              ) : galaxy.galaxyType === "Grand Design Spiral" || galaxy.galaxyType === "Spiral" ? (
                /* Grand Design Spiral */
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="absolute w-56 h-56 rounded-full border border-dashed border-cyan-400/40 animate-[spin_30s_linear_infinite]" />
                  <div className="absolute w-40 h-40 rounded-full border-2 border-indigo-400/50 rotate-12" />
                  <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-cyan-400/50 via-white to-cyan-300/80 blur-[2px] shadow-[0_0_40px_rgba(56,189,248,0.8)]" />
                  <div className="absolute w-8 h-8 rounded-full bg-white shadow-[0_0_25px_rgba(255,255,255,1)]" />
                </div>
              ) : (
                /* Irregular / Magellanic Cloud */
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="w-44 h-28 rounded-[40%_60%_70%_30%] bg-gradient-to-br from-fuchsia-600/40 via-purple-400/60 to-pink-300/70 blur-[3px] rotate-12 shadow-[0_0_40px_rgba(217,70,239,0.6)]" />
                  <div className="absolute w-7 h-7 rounded-full bg-white/90 shadow-[0_0_18px_rgba(255,255,255,0.9)] -translate-x-6 -translate-y-3" />
                  <div className="absolute w-5 h-5 rounded-full bg-cyan-300/90 shadow-[0_0_14px_rgba(56,189,248,0.9)] translate-x-8 translate-y-5" />
                </div>
              )}

              <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 border border-white/10 text-[9px] font-mono text-slate-400">
                CSS Astrophysical Simulation
              </div>
            </div>
          </div>

          {/* Key Primary Metadata */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`text-xs font-mono uppercase px-3 py-1 rounded-full border ${typeBadgeStyles[galaxy.galaxyType] || "bg-indigo-500/10 text-indigo-300 border-indigo-500/25"}`}
              >
                {galaxy.galaxyType}
              </span>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-slate-300">
                {galaxy.distanceDisplay}
              </span>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-slate-300">
                Stars: {galaxy.estimatedStarCount}
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-baseline gap-3">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {galaxy.name}
                </h2>
                {galaxy.alternateName && (
                  <span className="text-sm font-mono text-indigo-300">
                    ({galaxy.alternateName})
                  </span>
                )}
              </div>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
                {galaxy.description}
              </p>
            </div>

            {/* Quick summary cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                <span className="text-[10px] text-slate-400 font-mono uppercase block">
                  Constellation
                </span>
                <span className="text-sm sm:text-base font-bold text-cyan-400 font-mono truncate block" title={galaxy.constellation}>
                  {galaxy.constellation.split(" ")[0]}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                <span className="text-[10px] text-slate-400 font-mono uppercase block">
                  Optical Span
                </span>
                <span className="text-sm sm:text-base font-bold text-white font-mono">
                  {galaxy.approximateDiameterLightYears.toLocaleString()} ly
                </span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                <span className="text-[10px] text-slate-400 font-mono uppercase block">
                  Stellar Census
                </span>
                <span className="text-sm sm:text-base font-bold text-indigo-400 font-mono truncate block" title={galaxy.estimatedStarCount}>
                  {galaxy.estimatedStarCount}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                <span className="text-[10px] text-slate-400 font-mono uppercase block">
                  Galactic Distance
                </span>
                <span className="text-sm sm:text-base font-bold text-amber-400 font-mono truncate block" title={galaxy.distanceDisplay}>
                  {galaxy.distanceLightYears === 0 ? "0 ly (Home)" : `${(galaxy.distanceLightYears! / 1000000).toFixed(1)}M ly`}
                </span>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Complete Extragalactic Telemetry Matrix */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-indigo-400">
          <Orbit className="w-4 h-4" />
          <h2 className="text-lg font-bold text-white tracking-wide uppercase font-mono text-sm">
            Extragalactic Telemetry &amp; Physical Parameters
          </h2>
        </div>
        <GalaxyStats galaxy={galaxy} />
      </section>

      {/* Structural Morphology, Discovery, and Highlights */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400">
          <Telescope className="w-4 h-4" />
          <h2 className="text-lg font-bold text-white tracking-wide uppercase font-mono text-sm">
            Morphological Architecture &amp; Astronomical Timeline
          </h2>
        </div>
        <GalaxyFacts galaxy={galaxy} />
      </section>

      {/* Adjacent System Navigation */}
      <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
        {prevGalaxy ? (
          <Link
            href={`/galaxies/${prevGalaxy.slug}`}
            className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.05] hover:border-white/15 transition-all w-full sm:w-auto"
          >
            <ArrowLeft className="w-4 h-4 text-indigo-400" />
            <div className="text-left">
              <span className="text-[10px] text-slate-500 font-mono uppercase block">
                Previous System
              </span>
              <span className="text-sm font-semibold text-white">
                {prevGalaxy.name} ({prevGalaxy.galaxyType})
              </span>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextGalaxy && (
          <Link
            href={`/galaxies/${nextGalaxy.slug}`}
            className="flex items-center justify-end gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.05] hover:border-white/15 transition-all w-full sm:w-auto text-right"
          >
            <div>
              <span className="text-[10px] text-slate-500 font-mono uppercase block">
                Next System
              </span>
              <span className="text-sm font-semibold text-white">
                {nextGalaxy.name} ({nextGalaxy.galaxyType})
              </span>
            </div>
            <ArrowRight className="w-4 h-4 text-indigo-400" />
          </Link>
        )}
      </div>
    </div>
  );
}

export default function GalaxyDetailPage({ params }: GalaxyPageProps) {
  return (
    <PageContainer>
      <Suspense
        fallback={
          <div className="py-24 text-center space-y-4">
            <div className="w-8 h-8 mx-auto border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-slate-400 font-mono">
              Resolving extragalactic coordinates and stellar density profiles...
            </p>
          </div>
        }
      >
        <GalaxyDetailContent params={params} />
      </Suspense>
    </PageContainer>
  );
}

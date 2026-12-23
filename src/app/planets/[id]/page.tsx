import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Compass, Sparkles } from "lucide-react";
import { getPlanetBySlug, getAllPlanets } from "@/data/planets";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { PlanetStats } from "@/components/planets/PlanetStats";
import { PlanetFacts } from "@/components/planets/PlanetFacts";

interface PlanetPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const planets = getAllPlanets();
  return planets.map((planet) => ({
    id: planet.slug,
  }));
}

export async function generateMetadata({
  params,
}: PlanetPageProps): Promise<Metadata> {
  const { id } = await params;
  const planet = getPlanetBySlug(id);

  if (!planet) {
    return {
      title: "Planet Not Found",
      description: "The requested celestial planet could not be located in the solar archive.",
    };
  }

  return {
    title: `${planet.name} – Planetary Dossier`,
    description: planet.description,
  };
}

async function PlanetDetailContent({ params }: PlanetPageProps) {
  const { id } = await params;
  const planet = getPlanetBySlug(id);

  if (!planet) {
    notFound();
  }

  const allPlanets = getAllPlanets();
  const currentIndex = allPlanets.findIndex((p) => p.slug === planet.slug);
  const prevPlanet = currentIndex > 0 ? allPlanets[currentIndex - 1] : null;
  const nextPlanet =
    currentIndex < allPlanets.length - 1 ? allPlanets[currentIndex + 1] : null;

  const au = (planet.distanceFromSunKm / 149597870.7).toFixed(2);

  const typeBadgeStyles = {
    Terrestrial: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    "Gas Giant": "bg-amber-500/10 text-amber-300 border-amber-500/20",
    "Ice Giant": "bg-sky-500/10 text-sky-300 border-sky-500/20",
  };

  return (
    <div className="space-y-10">
      {/* Page Header & Navigation */}
      <PageHeader
        badge={`SOLAR SYSTEM DOSSIER • POSITION #${currentIndex + 1}`}
        title={planet.name}
        description={planet.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Planets", href: "/planets" },
          { label: planet.name },
        ]}
        action={
          <Button
            href="/planets"
            variant="secondary"
            size="sm"
            icon={<ArrowLeft className="w-4 h-4" />}
            iconPosition="left"
          >
            All Planets
          </Button>
        }
      />

      {/* Visual Celestial Hero Showcase */}
      <GlassCard glow="cyan" className="p-6 sm:p-10 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Planet Visual Art Showcase */}
          <div className="lg:col-span-5 flex items-center justify-center py-6">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
              {/* Orbital ambient ring/halo */}
              <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.15),transparent_70%)] animate-pulse" />

              {/* Rings for Saturn or Uranus */}
              {planet.ring && (
                <div
                  className={`absolute w-80 sm:w-96 h-20 rounded-full border-4 border-amber-300/40 shadow-[0_0_25px_rgba(250,204,21,0.3)] pointer-events-none ${
                    planet.slug === "uranus"
                      ? "rotate-[75deg] border-cyan-300/40 shadow-[0_0_25px_rgba(56,189,248,0.3)]"
                      : "rotate-[-25deg]"
                  }`}
                />
              )}

              {/* Sphere body with depth gradients and lighting */}
              <div
                className={`relative w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-gradient-to-tr ${planet.artStyle} shadow-[inset_-16px_-16px_36px_rgba(0,0,0,0.9),0_0_40px_rgba(255,255,255,0.15)] flex items-center justify-center`}
              >
                {/* Surface highlight reflection */}
                <div className="absolute inset-0 rounded-full opacity-40 bg-[radial-gradient(ellipse_at_30%_25%,rgba(255,255,255,0.8),transparent_55%)]" />
              </div>
            </div>
          </div>

          {/* Key Primary Metadata */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`text-xs font-mono uppercase px-3 py-1 rounded-full border ${typeBadgeStyles[planet.type]}`}
              >
                {planet.type}
              </span>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-slate-300">
                Heliocentric: {au} AU
              </span>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-slate-300">
                Moons: {planet.moonCount}
              </span>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Astrophysical Profile
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
                {planet.description}
              </p>
            </div>

            {/* Quick telemetry summary cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                <span className="text-[10px] text-slate-400 font-mono uppercase block">
                  Solar Distance
                </span>
                <span className="text-sm sm:text-base font-bold text-cyan-400 font-mono">
                  {au} AU
                </span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                <span className="text-[10px] text-slate-400 font-mono uppercase block">
                  Equat. Diameter
                </span>
                <span className="text-sm sm:text-base font-bold text-white font-mono">
                  {planet.diameterKm.toLocaleString()} km
                </span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                <span className="text-[10px] text-slate-400 font-mono uppercase block">
                  Orbital Period
                </span>
                <span className="text-sm sm:text-base font-bold text-indigo-400 font-mono">
                  {planet.orbitalPeriodDays}d
                </span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                <span className="text-[10px] text-slate-400 font-mono uppercase block">
                  Mean Temp
                </span>
                <span className="text-sm sm:text-base font-bold text-amber-400 font-mono">
                  {planet.averageTemperatureC}°C
                </span>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Complete Scientific Telemetry Matrix */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400">
          <Compass className="w-4 h-4" />
          <h2 className="text-lg font-bold text-white tracking-wide uppercase font-mono text-sm">
            Complete Telemetry &amp; Physical Specifications
          </h2>
        </div>
        <PlanetStats planet={planet} />
      </section>

      {/* Atmospheric Profile, Discovery, and Verified Facts */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-indigo-400">
          <Sparkles className="w-4 h-4" />
          <h2 className="text-lg font-bold text-white tracking-wide uppercase font-mono text-sm">
            Atmospheric &amp; Observational Analysis
          </h2>
        </div>
        <PlanetFacts planet={planet} />
      </section>

      {/* Adjacent Orbit Planetary Navigation */}
      <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
        {prevPlanet ? (
          <Link
            href={`/planets/${prevPlanet.slug}`}
            className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.05] hover:border-white/15 transition-all w-full sm:w-auto"
          >
            <ArrowLeft className="w-4 h-4 text-cyan-400" />
            <div className="text-left">
              <span className="text-[10px] text-slate-500 font-mono uppercase block">
                Inner Orbit
              </span>
              <span className="text-sm font-semibold text-white">
                {prevPlanet.name} ({prevPlanet.type})
              </span>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextPlanet && (
          <Link
            href={`/planets/${nextPlanet.slug}`}
            className="flex items-center justify-end gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.05] hover:border-white/15 transition-all w-full sm:w-auto text-right"
          >
            <div>
              <span className="text-[10px] text-slate-500 font-mono uppercase block">
                Outer Orbit
              </span>
              <span className="text-sm font-semibold text-white">
                {nextPlanet.name} ({nextPlanet.type})
              </span>
            </div>
            <ArrowRight className="w-4 h-4 text-cyan-400" />
          </Link>
        )}
      </div>
    </div>
  );
}

export default function PlanetDetailPage({ params }: PlanetPageProps) {
  return (
    <PageContainer>
      <Suspense
        fallback={
          <div className="py-24 text-center space-y-4">
            <div className="w-8 h-8 mx-auto border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-slate-400 font-mono">
              Acquiring planetary telemetry and atmospheric spectroscopic data...
            </p>
          </div>
        }
      >
        <PlanetDetailContent params={params} />
      </Suspense>
    </PageContainer>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { getAllPlanets } from "@/data/planets";

export function FeaturedPlanets() {
  const allPlanets = getAllPlanets();
  // Curate 4 featured solar worlds from the single source of truth dataset
  const featuredSlugs = ["earth", "mars", "jupiter", "saturn"];
  const featuredPlanets = featuredSlugs
    .map((slug) => allPlanets.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => p !== undefined);

  return (
    <section className="w-full space-y-8 my-8 sm:my-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <SectionHeading
          badge="SOLAR WORLDS"
          title="Featured Planets"
          description="Survey the physical parameters, atmospheric profiles, and orbital mechanics of solar system worlds."
        />
        <Link
          href="/planets"
          className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors shrink-0 group"
        >
          <span>All 8 Solar Planets</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {featuredPlanets.map((planet) => {
          const au = (planet.distanceFromSunKm / 149597870.7).toFixed(2);

          return (
            <GlassCard
              key={planet.id}
              hoverEffect
              glow="cyan"
              className="flex flex-col justify-between p-6"
            >
              <div>
                {/* Planetary Artwork Sphere */}
                <div className="relative w-full h-36 rounded-xl bg-black/40 border border-white/[0.06] flex items-center justify-center overflow-hidden mb-5">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.1),transparent_70%)]" />

                  {/* Ring for Saturn */}
                  {planet.ring && (
                    <div className="absolute w-36 h-10 rounded-full border-2 border-amber-300/40 rotate-[-25deg] shadow-[0_0_15px_rgba(250,204,21,0.2)]" />
                  )}

                  {/* Spherical planet body */}
                  <div
                    className={`relative w-20 h-20 rounded-full bg-gradient-to-tr ${planet.artStyle} shadow-[inset_-8px_-8px_16px_rgba(0,0,0,0.8),0_0_20px_rgba(255,255,255,0.15)] flex items-center justify-center`}
                  >
                    <div className="absolute inset-0 rounded-full opacity-30 bg-[radial-gradient(ellipse_at_30%_30%,rgba(255,255,255,0.7),transparent_50%)]" />
                  </div>
                </div>

                {/* Text Info */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      {planet.type}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">
                      {au} AU
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-100">{planet.name}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {planet.description}
                  </p>
                  <div className="pt-2 text-[11px] font-mono text-slate-500">
                    Orbit:{" "}
                    <span className="text-slate-300">
                      {au} AU ({planet.distanceFromSunKm.toLocaleString()} km)
                    </span>
                  </div>
                </div>
              </div>

              <Link
                href={`/planets/${planet.slug}`}
                className="inline-flex items-center gap-2 mt-6 text-xs sm:text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors group"
              >
                <span>View Details</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
}

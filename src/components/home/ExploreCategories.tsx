import Link from "next/link";
import { Globe, Orbit, Rocket, UserCheck, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";

export function ExploreCategories() {
  const categories = [
    {
      title: "Planetary Systems",
      description: "Atmospheres, surface gravity, chemical makeup, and orbital dynamics of solar planets.",
      href: "/planets",
      icon: <Globe className="w-6 h-6 text-cyan-400" />,
      accent: "cyan" as const,
      count: "8 Major Worlds",
    },
    {
      title: "Galactic Cartography",
      description: "Stellar structures, grand-design spirals, elliptical systems, and black hole clusters.",
      href: "/galaxies",
      icon: <Orbit className="w-6 h-6 text-indigo-400" />,
      accent: "indigo" as const,
      count: "Deep Sky Catalog",
    },
    {
      title: "Space Missions",
      description: "Historic lunar expeditions, active rover operations, and interstellar robotic voyagers.",
      href: "/missions",
      icon: <Rocket className="w-6 h-6 text-purple-400" />,
      accent: "purple" as const,
      count: "Expedition Logs",
    },
    {
      title: "Astronaut Registry",
      description: "Flight service logs, mission commanders, space station veterans, and spacewalk records.",
      href: "/astronauts",
      icon: <UserCheck className="w-6 h-6 text-emerald-400" />,
      accent: "cyan" as const,
      count: "Crew Manifest",
    },
  ];

  return (
    <section className="w-full space-y-8 my-8 sm:my-12">
      <SectionHeading
        badge="CATEGORIES"
        title="Explore the Cosmos"
        description="Navigate through specialized astronomical archives, mission manifests, and planetary surveys."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat, idx) => (
          <GlassCard key={idx} hoverEffect glow={cat.accent} className="flex flex-col justify-between p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center">
                  {cat.icon}
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                  {cat.count}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-100">{cat.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
                  {cat.description}
                </p>
              </div>
            </div>

            <Link
              href={cat.href}
              className="inline-flex items-center gap-2 mt-6 text-xs sm:text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors group"
            >
              <span>Explore Archive</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

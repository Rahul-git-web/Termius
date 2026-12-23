import { Rocket, Compass, Sparkles, Orbit } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="relative w-full pt-4 sm:pt-10 pb-8 sm:pb-16 flex flex-col items-center text-center">
      {/* Eyebrow Badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/25 shadow-[0_0_20px_-3px_rgba(56,189,248,0.25)] mb-6">
        <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
        <span>Explore the Universe</span>
      </div>

      {/* Main Heading */}
      <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-400 max-w-4xl px-2">
        Discover the Wonders of{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400">
          Space
        </span>
      </h1>

      {/* Description */}
      <p className="mt-5 text-sm sm:text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-normal leading-relaxed px-4">
        Embark on an interactive odyssey across the cosmos. Survey interplanetary worlds,
        distant galactic spirals, historic lunar voyages, and the intrepid voyagers
        expanding humanity&apos;s horizon.
      </p>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-8 w-full sm:w-auto px-4">
        <Button
          href="/planets"
          variant="primary"
          size="lg"
          icon={<Rocket className="w-5 h-5" />}
          className="w-full sm:w-auto"
        >
          Explore Planets
        </Button>
        <Button
          href="/galaxies"
          variant="secondary"
          size="lg"
          icon={<Compass className="w-5 h-5" />}
          className="w-full sm:w-auto"
        >
          Discover Galaxies
        </Button>
      </div>

      {/* CSS-based Cinematic Celestial Sphere Artwork */}
      <div className="relative mt-12 sm:mt-16 w-48 h-48 sm:w-64 sm:h-64 flex items-center justify-center select-none pointer-events-none">
        {/* Outer orbital rings */}
        <div className="absolute inset-[-20%] rounded-full border border-cyan-500/20 rotate-45 animate-[spin_60s_linear_infinite] motion-reduce:animate-none" />
        <div className="absolute inset-[-10%] rounded-full border border-dashed border-indigo-500/25 -rotate-12 animate-[spin_80s_linear_infinite_reverse] motion-reduce:animate-none" />

        {/* Ambient atmospheric haze */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/20 via-indigo-600/30 to-purple-600/20 blur-2xl" />

        {/* Planetary Sphere Body */}
        <div className="relative w-36 h-36 sm:w-48 sm:h-48 rounded-full bg-gradient-to-tr from-[#0b1329] via-[#1a2c5a] to-[#38bdf8] shadow-[inset_-15px_-15px_30px_rgba(0,0,0,0.8),0_0_50px_rgba(56,189,248,0.25)] flex items-center justify-center overflow-hidden">
          {/* Surface texture swirls */}
          <div className="absolute inset-0 opacity-40 bg-[radial-gradient(ellipse_at_30%_30%,rgba(255,255,255,0.4),transparent_60%)]" />
          <div className="absolute inset-0 opacity-30 bg-[linear-gradient(45deg,transparent_40%,rgba(99,102,241,0.6)_60%,transparent_80%)]" />

          {/* Central cosmic glyph */}
          <Orbit className="w-12 h-12 text-cyan-200/40 animate-pulse motion-reduce:animate-none" />
        </div>
      </div>
    </section>
  );
}

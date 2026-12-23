import { PlanetData } from "@/types";
import { GlassCard } from "@/components/ui/GlassCard";
import { Wind, Telescope, Sparkles, CheckCircle2 } from "lucide-react";

interface PlanetFactsProps {
  planet: PlanetData;
}

export function PlanetFacts({ planet }: PlanetFactsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Atmosphere composition */}
      <GlassCard glow="cyan" className="p-6 space-y-4">
        <div className="flex items-center gap-3 text-cyan-400">
          <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
            <Wind className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-100">Atmospheric Profile</h3>
            <span className="text-[10px] text-slate-500 uppercase font-mono">Spectroscopic Signature</span>
          </div>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed">
          Primary atmospheric constituents and volatile vapor compounds identified in planetary spectroscopic surveys:
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {planet.atmosphere.map((gas, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.04] border border-white/10 text-slate-200"
            >
              {gas}
            </span>
          ))}
        </div>
      </GlassCard>

      {/* Discovery & Observation Record */}
      <GlassCard glow="indigo" className="p-6 space-y-4">
        <div className="flex items-center gap-3 text-indigo-400">
          <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
            <Telescope className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-100">Discovery Record</h3>
            <span className="text-[10px] text-slate-500 uppercase font-mono">Observational History</span>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {planet.discovery}
        </p>

        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] text-[11px] text-slate-400 font-mono">
          Catalog Source: NASA Goddard Space Flight Center Planetary Fact Sheet.
        </div>
      </GlassCard>

      {/* Verified Scientific Highlights */}
      <GlassCard glow="purple" className="p-6 space-y-4">
        <div className="flex items-center gap-3 text-purple-400">
          <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-100">Astrophysical Highlights</h3>
            <span className="text-[10px] text-slate-500 uppercase font-mono">Verified Characteristics</span>
          </div>
        </div>

        <ul className="space-y-3 pt-1">
          {planet.interestingFacts.map((fact, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
              <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
              <span>{fact}</span>
            </li>
          ))}
        </ul>
      </GlassCard>
    </div>
  );
}

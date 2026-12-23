import { GalaxyData } from "@/types";
import { GlassCard } from "@/components/ui/GlassCard";
import {
  Telescope,
  Sparkles,
  CheckCircle2,
  Layers,
  ExternalLink,
} from "lucide-react";

interface GalaxyFactsProps {
  galaxy: GalaxyData;
}

export function GalaxyFacts({ galaxy }: GalaxyFactsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Notable Structural Features */}
      <GlassCard glow="indigo" className="p-6 space-y-4">
        <div className="flex items-center gap-3 text-indigo-400">
          <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-100">
              Notable Structural Features
            </h3>
            <span className="text-[10px] text-slate-500 uppercase font-mono">
              Morphological Characteristics
            </span>
          </div>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed">
          Primary astrophysical structures, spiral arms, dust complexes, and high-energy emission regions:
        </p>

        <ul className="space-y-2.5 pt-1">
          {galaxy.notableFeatures.map((feat, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0 mt-1.5" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </GlassCard>

      {/* Discovery & Historical Records */}
      <GlassCard glow="cyan" className="p-6 space-y-4">
        <div className="flex items-center gap-3 text-cyan-400">
          <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
            <Telescope className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-100">
              Discovery &amp; Observational History
            </h3>
            <span className="text-[10px] text-slate-500 uppercase font-mono">
              Historical Timeline
            </span>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {galaxy.discoveryHistory}
        </p>

        <div className="pt-2 border-t border-white/[0.06] space-y-2">
          <span className="text-[10px] text-slate-400 font-mono uppercase block">
            Academic Reference Citations
          </span>
          <div className="space-y-1">
            {galaxy.sourceReferences.map((ref, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 text-[11px] text-slate-400 font-mono"
              >
                <ExternalLink className="w-3 h-3 text-cyan-400 shrink-0" />
                <span className="truncate">{ref}</span>
              </div>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* Verified Astrophysical Highlights */}
      <GlassCard glow="purple" className="p-6 space-y-4">
        <div className="flex items-center gap-3 text-purple-400">
          <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-100">
              Astrophysical Highlights
            </h3>
            <span className="text-[10px] text-slate-500 uppercase font-mono">
              Empirical Findings
            </span>
          </div>
        </div>

        <ul className="space-y-3 pt-1">
          {galaxy.interestingFacts.map((fact, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed"
            >
              <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
              <span>{fact}</span>
            </li>
          ))}
        </ul>
      </GlassCard>
    </div>
  );
}

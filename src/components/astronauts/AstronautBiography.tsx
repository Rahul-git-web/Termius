import { CheckCircle2, Sparkles, BookOpen, ExternalLink, Quote } from "lucide-react";
import { AstronautData } from "@/types";
import { GlassCard } from "@/components/ui/GlassCard";

interface AstronautBiographyProps {
  astronaut: AstronautData;
}

export function AstronautBiography({ astronaut }: AstronautBiographyProps) {
  // Split biography into readable paragraphs
  const paragraphs = astronaut.biography.split("\n\n").filter(Boolean);

  return (
    <div className="space-y-8">
      {/* Career Summary Quote Card */}
      <GlassCard glow="cyan" className="p-6 sm:p-8 relative overflow-hidden">
        <div className="pointer-events-none absolute -right-4 -bottom-4 text-cyan-500/5">
          <Quote className="h-32 w-32" />
        </div>
        <div className="relative z-10 flex items-start gap-4">
          <div className="rounded-xl bg-cyan-500/10 p-2.5 text-cyan-400 border border-cyan-500/20 shrink-0">
            <Quote className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-300 mb-1">
              Career Executive Summary
            </h3>
            <p className="text-base sm:text-lg font-medium text-slate-200 leading-relaxed italic">
              &ldquo;{astronaut.careerSummary}&rdquo;
            </p>
          </div>
        </div>
      </GlassCard>

      {/* Full Biography Narrative */}
      <GlassCard className="p-6 sm:p-8">
        <h3 className="text-lg font-bold text-slate-100 mb-4 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-indigo-400" />
          <span>Biographical Chronicle</span>
        </h3>
        <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
          {paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </GlassCard>

      {/* Achievements and Interesting Facts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Achievements Card */}
        <GlassCard glow="indigo" className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-100 mb-4 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              <span>Historic Milestones & Honors</span>
            </h3>
            <ul className="space-y-3">
              {astronaut.achievements.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                  <span className="mt-1 flex h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </GlassCard>

        {/* Interesting Facts Card */}
        <GlassCard glow="purple" className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-100 mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-400" />
              <span>Notable Spaceflight Trivia</span>
            </h3>
            <ul className="space-y-3">
              {astronaut.interestingFacts.map((fact, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                  <span className="mt-1 flex h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        </GlassCard>
      </div>

      {/* Official Source References & Citations */}
      <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-4 sm:p-5 backdrop-blur-sm">
        <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
          <ExternalLink className="h-3.5 w-3.5 text-cyan-400" />
          <span>Official Space Agency Archives & Citations</span>
        </h4>
        <ul className="space-y-1.5">
          {astronaut.sourceReferences.map((ref, idx) => (
            <li key={idx} className="text-xs font-mono text-slate-400 flex items-center gap-2">
              <span className="text-cyan-500/70">#0{idx + 1}</span>
              <span>{ref}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

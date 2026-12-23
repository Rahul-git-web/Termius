import React from "react";
import { Building2, CheckCircle2, Calendar } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function ExperienceSection() {
  const { experience } = PORTFOLIO_DATA;

  return (
    <section id="experience" className="py-8 sm:py-12">
      <SectionHeading
        title="Professional Experience"
        description="Commercial and client software development contributions, technical responsibilities, and key project areas."
      />

      <div className="max-w-4xl mx-auto mt-8 space-y-6">
        {experience.map((item, index) => (
          <div key={index} className="relative pl-6 sm:pl-8 border-l-2 border-indigo-500/30">
            {/* Timeline node */}
            <div className="absolute -left-[9px] top-6 w-4 h-4 rounded-full bg-indigo-500 border-4 dark:border-[#030712] border-slate-50 shadow-lg shadow-indigo-500/50" />

            <GlassCard hoverEffect glow="indigo" className="p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <div className="flex items-center gap-2 dark:text-indigo-400 text-indigo-600 mb-1">
                    <Building2 className="w-4 h-4" />
                    <h3 className="text-lg sm:text-xl font-bold dark:text-white text-slate-900">
                      {item.company}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm font-medium dark:text-slate-300 text-slate-700">
                    {item.role}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono dark:bg-white/[0.04] bg-indigo-50 dark:border-white/10 border-indigo-200 dark:text-slate-300 text-slate-700 self-start sm:self-auto">
                  <Calendar className="w-3 h-3 dark:text-cyan-400 text-indigo-600" />
                  <span>{item.period}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm dark:text-slate-300 text-slate-600 leading-relaxed mb-6">
                {item.description}
              </p>

              {/* Work Areas bullet list */}
              <div className="space-y-3 mb-6">
                <h4 className="text-xs font-mono uppercase tracking-wider dark:text-slate-400 text-slate-500">
                  Key Technical Responsibilities & Project Areas:
                </h4>
                <div className="space-y-2">
                  {item.workAreas.map((area, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm dark:text-slate-300 text-slate-700">
                      <CheckCircle2 className="w-4 h-4 dark:text-cyan-400 text-indigo-600 shrink-0 mt-0.5" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects mentioned chips */}
              <div className="flex flex-wrap items-center gap-2 pt-4 border-t dark:border-white/[0.06] border-slate-200">
                <span className="text-[11px] font-mono uppercase dark:text-slate-400 text-slate-500">
                  Key Projects:
                </span>
                {item.projectsMentioned.map((proj) => (
                  <span
                    key={proj}
                    className="px-2.5 py-1 rounded-md text-xs font-mono dark:bg-indigo-500/10 bg-indigo-50 dark:text-indigo-300 text-indigo-700 border dark:border-indigo-500/20 border-indigo-200"
                  >
                    {proj}
                  </span>
                ))}
              </div>

              {/* Technologies used */}
              <div className="flex flex-wrap items-center gap-1.5 mt-3">
                <span className="text-[11px] font-mono uppercase dark:text-slate-400 text-slate-500 mr-1">
                  Stack:
                </span>
                {item.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded text-[11px] font-mono dark:bg-white/[0.03] bg-slate-100 dark:text-slate-400 text-slate-600 border dark:border-white/[0.06] border-slate-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </GlassCard>
          </div>
        ))}
      </div>
    </section>
  );
}

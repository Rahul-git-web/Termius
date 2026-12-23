import React from "react";
import { GraduationCap } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function EducationSection() {
  const { education } = PORTFOLIO_DATA;

  return (
    <section id="education" className="py-8 sm:py-12">
      <SectionHeading
        title="Education & Academic Background"
        description="Foundational studies in computer science, software engineering principles, and computing technology."
      />

      <div className="max-w-4xl mx-auto mt-8 grid grid-cols-1 gap-6">
        {education.map((item, index) => (
          <GlassCard key={index} hoverEffect glow="purple" className="p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl dark:bg-purple-500/10 bg-purple-50 dark:border-purple-500/20 border-purple-200 dark:text-purple-400 text-purple-600 flex items-center justify-center shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="text-base sm:text-lg font-bold dark:text-white text-slate-900">
                    {item.degree}
                  </h3>
                  <span className="text-xs font-mono dark:text-cyan-400 text-indigo-600">
                    {item.fieldOfStudy}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-medium dark:text-slate-400 text-slate-500">
                  {item.institution}
                </p>
                <p className="text-xs sm:text-sm dark:text-slate-300 text-slate-600 leading-relaxed pt-2 border-t dark:border-white/[0.06] border-slate-200">
                  {item.description}
                </p>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

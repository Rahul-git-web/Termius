import React from "react";
import {
  Code,
  Server,
  Database,
  Wrench,
  CheckCircle2,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PORTFOLIO_DATA, SkillCategory } from "@/data/portfolio";

export function SkillsSection() {
  const { skills } = PORTFOLIO_DATA;

  const categories: {
    key: keyof typeof skills;
    category: SkillCategory;
    icon: React.ReactNode;
    glow: "cyan" | "purple" | "indigo" | "none";
    accentBorder: string;
  }[] = [
    {
      key: "frontend",
      category: skills.frontend,
      icon: <Code className="w-5 h-5 dark:text-cyan-400 text-cyan-600" />,
      glow: "cyan",
      accentBorder: "border-cyan-500/30",
    },
    {
      key: "backend",
      category: skills.backend,
      icon: <Server className="w-5 h-5 dark:text-purple-400 text-purple-600" />,
      glow: "purple",
      accentBorder: "border-purple-500/30",
    },
    {
      key: "database",
      category: skills.database,
      icon: <Database className="w-5 h-5 dark:text-indigo-400 text-indigo-600" />,
      glow: "indigo",
      accentBorder: "border-indigo-500/30",
    },
    {
      key: "tools",
      category: skills.tools,
      icon: <Wrench className="w-5 h-5 dark:text-emerald-400 text-emerald-600" />,
      glow: "cyan",
      accentBorder: "border-emerald-500/30",
    },
  ];

  return (
    <section id="skills" className="py-8 sm:py-12">
      <SectionHeading
        title="Technical Skills & Proficiencies"
        description="Languages, frameworks, libraries, databases, and developer tools applied in building full-stack applications."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        {categories.map(({ key, category, icon, glow }) => (
          <GlassCard
            key={key}
            hoverEffect
            glow={glow}
            className="p-6 flex flex-col justify-between"
          >
            <div>
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl dark:bg-white/[0.04] bg-indigo-50 dark:border-white/10 border-indigo-200/80 flex items-center justify-center">
                  {icon}
                </div>
                <div>
                  <h3 className="text-base font-bold dark:text-white text-slate-900">{category.title}</h3>
                  <p className="text-xs dark:text-slate-400 text-slate-600">{category.description}</p>
                </div>
              </div>

              {/* Skills Badges Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-5">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-2 p-2.5 rounded-xl dark:bg-white/[0.03] bg-slate-50/80 dark:border-white/[0.06] border-slate-200/80 hover:dark:bg-white/[0.07] hover:bg-white hover:border-indigo-400/30 transition-all group shadow-sm"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 dark:text-cyan-400 text-indigo-600 group-hover:scale-110 transition-transform shrink-0" />
                    <span className="text-xs font-medium dark:text-slate-200 text-slate-700 group-hover:dark:text-white group-hover:text-slate-950 transition-colors truncate">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t dark:border-white/[0.06] border-slate-200 flex items-center justify-between text-[11px] font-mono dark:text-slate-500 text-slate-600">
              <span>{category.skills.length} competencies listed</span>
              <span className="dark:text-cyan-400/80 text-indigo-600 font-medium">Active Stack</span>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

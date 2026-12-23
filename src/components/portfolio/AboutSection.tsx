import React from "react";
import {
  Layout,
  Server,
  Database,
  Smartphone,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function AboutSection({ showCta = true }: { showCta?: boolean }) {
  const { developer } = PORTFOLIO_DATA;

  const iconMap: Record<string, React.ReactNode> = {
    "Frontend Development": <Layout className="w-5 h-5 dark:text-cyan-400 text-cyan-600" />,
    "React & Next.js": <Sparkles className="w-5 h-5 dark:text-indigo-400 text-indigo-600" />,
    "Backend API Integration": <Server className="w-5 h-5 dark:text-purple-400 text-purple-600" />,
    "Responsive UI Development": <Smartphone className="w-5 h-5 dark:text-cyan-400 text-cyan-600" />,
    "Database Integration": <Database className="w-5 h-5 dark:text-indigo-400 text-indigo-600" />,
    "Continuous Learning": <GraduationCap className="w-5 h-5 dark:text-emerald-400 text-emerald-600" />,
  };

  return (
    <section id="about" className="py-8 sm:py-12">
      <SectionHeading
        title="About Me"
        description="Full stack developer passionate about building reliable software, responsive interfaces, and modern digital products."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-8">
        {/* Left column: Narrative biography */}
        <div className="lg:col-span-5 space-y-4">
          <GlassCard className="p-6 sm:p-8 space-y-4">
            <h3 className="text-lg font-bold dark:text-white text-slate-900 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full dark:bg-cyan-400 bg-indigo-600" />
              <span>Developer Profile</span>
            </h3>

            {developer.aboutBio.map((paragraph, index) => (
              <p key={index} className="text-sm dark:text-slate-300 text-slate-600 leading-relaxed">
                {paragraph}
              </p>
            ))}

            {showCta && (
              <div className="pt-4 flex flex-wrap gap-3">
                <Button href="/skills" variant="outline" size="sm">
                  Explore My Skills
                </Button>
                <Button href="/experience" variant="secondary" size="sm">
                  View Experience
                </Button>
              </div>
            )}
          </GlassCard>
        </div>

        {/* Right column: Core technical competencies grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {developer.highlights.map((item) => (
            <GlassCard
              key={item.title}
              hoverEffect
              glow="indigo"
              className="p-5 flex flex-col justify-start"
            >
              <div className="w-10 h-10 rounded-xl dark:bg-white/[0.04] bg-indigo-50 dark:border-white/10 border-indigo-200/80 flex items-center justify-center mb-3">
                {iconMap[item.title] || <Sparkles className="w-5 h-5 dark:text-cyan-400 text-indigo-600" />}
              </div>
              <h4 className="text-sm font-semibold dark:text-white text-slate-900 mb-1.5">{item.title}</h4>
              <p className="text-xs dark:text-slate-400 text-slate-600 leading-relaxed">{item.description}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

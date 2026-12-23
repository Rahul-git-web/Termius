import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/PageContainer";
import { SkillsSection } from "@/components/portfolio/SkillsSection";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Code2, Server, Database } from "lucide-react";

export const metadata: Metadata = {
  title: "Skills & Proficiencies",
  description:
    "Explore the technical skills, frameworks, and developer toolset of Rahul Yadav, Full Stack Developer.",
};

export default function SkillsPage() {
  return (
    <PageContainer size="default" className="flex flex-col gap-12 py-8 sm:py-12">
      <SkillsSection />

      {/* Skills Philosophy & Approach */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard hoverEffect glow="cyan" className="p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl dark:bg-cyan-500/10 bg-cyan-50 dark:border-cyan-500/20 border-cyan-200 flex items-center justify-center dark:text-cyan-400 text-cyan-600">
            <Code2 className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold dark:text-white text-slate-900">Modern UI Architecture</h3>
          <p className="text-xs dark:text-slate-300 text-slate-600 leading-relaxed">
            Prioritizing clean component structure, accessibility, performance budgets,
            and modular design tokens with React and Tailwind CSS.
          </p>
        </GlassCard>

        <GlassCard hoverEffect glow="indigo" className="p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl dark:bg-indigo-500/10 bg-indigo-50 dark:border-indigo-500/20 border-indigo-200 flex items-center justify-center dark:text-indigo-400 text-indigo-600">
            <Server className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold dark:text-white text-slate-900">Robust API Design</h3>
          <p className="text-xs dark:text-slate-300 text-slate-600 leading-relaxed">
            Structuring RESTful endpoints with strict parameter whitelisting, bounded
            pagination, predictable JSON envelopes, and safe error handling.
          </p>
        </GlassCard>

        <GlassCard hoverEffect glow="purple" className="p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl dark:bg-purple-500/10 bg-purple-50 dark:border-purple-500/20 border-purple-200 flex items-center justify-center dark:text-purple-400 text-purple-600">
            <Database className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold dark:text-white text-slate-900">Data Modeling & ORM</h3>
          <p className="text-xs dark:text-slate-300 text-slate-600 leading-relaxed">
            Building reliable relational models with MySQL and Prisma ORM, utilizing
            migrations, unique constraints, and relation joins.
          </p>
        </GlassCard>
      </div>

      {/* Bottom CTA */}
      <div className="pt-6 border-t dark:border-white/[0.08] border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold dark:text-white text-slate-900 mb-1">See these skills in action</h3>
          <p className="text-xs dark:text-slate-400 text-slate-600">
            Review the application portfolio showcasing these technologies.
          </p>
        </div>
        <Button
          href="/projects"
          variant="primary"
          size="md"
          icon={<ArrowRight className="w-4 h-4" />}
          iconPosition="right"
        >
          View Projects
        </Button>
      </div>
    </PageContainer>
  );
}

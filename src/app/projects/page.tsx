import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/PageContainer";
import { ProjectExplorerClient } from "@/components/portfolio/ProjectExplorerClient";
import { GlassCard } from "@/components/ui/GlassCard";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Terminal } from "lucide-react";

export const metadata: Metadata = {
  title: "Projects & Portfolio",
  description:
    "Explore full-stack applications, interactive frontends, video AI integrations, and productivity tools built by Rahul Yadav.",
};

export default function ProjectsPage() {
  const { projects } = PORTFOLIO_DATA;

  return (
    <PageContainer size="default" className="flex flex-col gap-8 sm:gap-10 py-8 sm:py-12">
      {/* Overview Banner */}
      <GlassCard className="p-6 sm:p-8 dark:border-indigo-500/20 border-indigo-200/80 dark:bg-gradient-to-r dark:from-indigo-950/20 dark:via-purple-950/20 dark:to-transparent bg-gradient-to-r from-indigo-50/60 via-purple-50/60 to-transparent">
        <div className="flex items-center gap-2 dark:text-cyan-400 text-indigo-600 text-xs font-mono mb-2">
          <Terminal className="w-4 h-4" />
          <span>PROJECT CATALOG</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black dark:text-white text-slate-900 mb-2">
          Applications &amp; Engineering Work
        </h1>
        <p className="text-sm dark:text-slate-300 text-slate-600 max-w-3xl leading-relaxed">
          Filter and explore completed web applications, interactive fantasy realms,
          video AI generation tooling, and productivity utilities.
        </p>
      </GlassCard>

      {/* Interactive Filterable Explorer Client */}
      <ProjectExplorerClient initialProjects={projects} />
    </PageContainer>
  );
}

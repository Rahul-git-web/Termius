import React from "react";
import { ArrowRight, Building2, Globe } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function ProjectsSection({
  showAllCta = false,
}: {
  showAllCta?: boolean;
}) {
  const allProjects = [...PORTFOLIO_DATA.projects].sort(
    (a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99)
  );
  const liveProjects = allProjects.filter((project) => Boolean(project.liveUrl));
  const companyProjects = allProjects.filter((project) => !project.liveUrl);

  return (
    <section id="projects" className="py-8 sm:py-12 space-y-12">
      {/* Live Projects Section */}
      <div>
        <SectionHeading
          title="Live Projects"
          description="Deployed applications currently live and accessible online."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {liveProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>

      {/* Company Projects Section */}
      {companyProjects.length > 0 && (
        <div className="pt-8 border-t dark:border-white/[0.08] border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider dark:text-cyan-400 text-indigo-600">
                <Building2 className="w-3.5 h-3.5" />
                <span>Geecon Systems Private Limited</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight dark:text-white text-slate-900">
                Projects Built at Geecon Systems Private Limited
              </h2>
              <p className="text-sm dark:text-slate-400 text-slate-600 max-w-2xl">
                Frontend, AI integration, and productivity applications built during my role at Geecon Systems Private Limited.
              </p>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono dark:bg-white/[0.04] bg-slate-100 dark:text-slate-300 text-slate-700 border dark:border-white/10 border-slate-200 w-fit shrink-0">
              <Globe className="w-3.5 h-3.5 dark:text-cyan-400 text-indigo-600" />
              <span>{companyProjects.length} Projects</span>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {companyProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      )}

      {showAllCta && (
        <div className="pt-2 text-center">
          <Button
            href="/projects"
            variant="outline"
            size="lg"
            icon={<ArrowRight className="w-4 h-4" />}
            iconPosition="right"
          >
            Explore All {allProjects.length} Projects
          </Button>
        </div>
      )}
    </section>
  );
}

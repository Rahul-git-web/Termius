"use client";

import React, { useState, useMemo } from "react";
import { ProjectItem } from "@/data/portfolio";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import {
  ProjectFilters,
  ProjectCategoryFilter,
} from "@/components/portfolio/ProjectFilters";
import { GlassCard } from "@/components/ui/GlassCard";
import { Building2, FolderX, Globe, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";

export interface ProjectExplorerClientProps {
  initialProjects: ProjectItem[];
}

const CATEGORIES: ProjectCategoryFilter[] = [
  "All",
  "Full Stack",
  "Frontend",
  "AI & Integration",
  "Web App",
];

export function ProjectExplorerClient({
  initialProjects,
}: ProjectExplorerClientProps) {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategoryFilter>("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProjects = useMemo(() => {
    return initialProjects
      .filter((project) => {
        const matchesCategory =
          activeCategory === "All" || project.category === activeCategory;

        const query = searchTerm.toLowerCase().trim();
        const matchesSearch =
          !query ||
          project.title.toLowerCase().includes(query) ||
          project.shortDescription.toLowerCase().includes(query) ||
          project.technologies.some((tech) => tech.toLowerCase().includes(query)) ||
          project.features.some((feat) => feat.toLowerCase().includes(query));

        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
  }, [initialProjects, activeCategory, searchTerm]);

  const liveProjects = filteredProjects.filter((project) => Boolean(project.liveUrl));
  const companyProjects = filteredProjects.filter((project) => !project.liveUrl);

  const handleReset = () => {
    setActiveCategory("All");
    setSearchTerm("");
  };

  return (
    <div className="space-y-10">
      {/* Interactive Filter Bar */}
      <ProjectFilters
        categories={CATEGORIES}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        totalResults={filteredProjects.length}
        totalProjects={initialProjects.length}
        onReset={handleReset}
      />

      {filteredProjects.length > 0 ? (
        <div className="space-y-12">
          {/* Live Projects */}
          {liveProjects.length > 0 && (
            <section aria-labelledby="live-projects-heading" className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b dark:border-white/[0.08] border-slate-200 pb-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider dark:text-emerald-400 text-emerald-700">
                    <Globe className="w-3.5 h-3.5" />
                    <span>Live Online</span>
                  </div>
                  <h2
                    id="live-projects-heading"
                    className="text-xl sm:text-2xl font-black dark:text-white text-slate-900"
                  >
                    Live Projects
                  </h2>
                </div>
                <span className="text-xs font-mono dark:text-slate-400 text-slate-600">
                  {liveProjects.length} {liveProjects.length === 1 ? "project" : "projects"}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {liveProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </section>
          )}

          {/* Company Projects */}
          {companyProjects.length > 0 && (
            <section aria-labelledby="company-projects-heading" className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b dark:border-white/[0.08] border-slate-200 pb-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider dark:text-cyan-400 text-indigo-600">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>Company Work</span>
                  </div>
                  <h2
                    id="company-projects-heading"
                    className="text-xl sm:text-2xl font-black dark:text-white text-slate-900"
                  >
                    Projects Built at Geecon Systems Private Limited
                  </h2>
                </div>
                <span className="text-xs font-mono dark:text-slate-400 text-slate-600">
                  {companyProjects.length} {companyProjects.length === 1 ? "project" : "projects"}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {companyProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </section>
          )}
        </div>
      ) : (
        <GlassCard className="p-12 text-center max-w-lg mx-auto space-y-4">
          <div className="w-12 h-12 rounded-full dark:bg-white/[0.04] bg-slate-100 dark:border-white/10 border-slate-200 flex items-center justify-center text-slate-400 mx-auto">
            <FolderX className="w-6 h-6 dark:text-slate-500 text-slate-400" />
          </div>
          <h3 className="text-lg font-bold dark:text-white text-slate-900">No projects found</h3>
          <p className="text-xs dark:text-slate-400 text-slate-600 leading-relaxed">
            No projects matched your criteria of{" "}
            {activeCategory !== "All" && `category "${activeCategory}" `}
            {searchTerm && `search query "${searchTerm}"`}.
          </p>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleReset}
            icon={<RefreshCw className="w-3.5 h-3.5" />}
            iconPosition="left"
            className="mt-2 text-xs"
          >
            Clear all filters
          </Button>
        </GlassCard>
      )}
    </div>
  );
}

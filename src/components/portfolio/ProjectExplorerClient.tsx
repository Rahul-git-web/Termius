"use client";

import React, { useState, useMemo } from "react";
import { ProjectItem } from "@/data/portfolio";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import {
  ProjectFilters,
  ProjectCategoryFilter,
} from "@/components/portfolio/ProjectFilters";
import { GlassCard } from "@/components/ui/GlassCard";
import { FolderX, RefreshCw } from "lucide-react";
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
        // Category match
        const matchesCategory =
          activeCategory === "All" || project.category === activeCategory;

        // Keyword match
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

  const handleReset = () => {
    setActiveCategory("All");
    setSearchTerm("");
  };

  return (
    <div className="space-y-8">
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

      {/* Projects Grid or Empty State */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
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

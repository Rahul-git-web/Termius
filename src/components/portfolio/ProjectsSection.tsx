import React from "react";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function ProjectsSection({
  limit,
  showAllCta = false,
}: {
  limit?: number;
  showAllCta?: boolean;
}) {
  const allProjects = [...PORTFOLIO_DATA.projects].sort(
    (a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99)
  );
  const displayProjects = limit ? allProjects.slice(0, limit) : allProjects;

  return (
    <section id="projects" className="py-8 sm:py-12">
      <SectionHeading
        title="Featured Projects"
        description="A selection of full-stack web applications, interactive frontends, and AI integrations."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {displayProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {showAllCta && (
        <div className="mt-10 text-center">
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

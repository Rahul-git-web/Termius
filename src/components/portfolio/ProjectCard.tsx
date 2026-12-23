import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ExternalLink,
  ArrowRight,
  Sparkles,
  Check,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { ProjectItem } from "@/data/portfolio";

export interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const glowMap = {
    cyan: "cyan",
    purple: "purple",
    indigo: "indigo",
    emerald: "cyan",
  } as const;

  const badgeColorMap = {
    cyan: "dark:bg-cyan-500/10 dark:text-cyan-300 dark:border-cyan-500/30 bg-cyan-50 text-cyan-800 border-cyan-200",
    purple: "dark:bg-purple-500/10 dark:text-purple-300 dark:border-purple-500/30 bg-purple-50 text-purple-800 border-purple-200",
    indigo: "dark:bg-indigo-500/10 dark:text-indigo-300 dark:border-indigo-500/30 bg-indigo-50 text-indigo-800 border-indigo-200",
    emerald: "dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/30 bg-emerald-50 text-emerald-800 border-emerald-200",
  };

  return (
    <GlassCard
      hoverEffect
      glow={glowMap[project.accentColor]}
      className="p-0 overflow-hidden flex flex-col justify-between group transition-all duration-300 motion-reduce:transition-none"
    >
      <div>
        {/* Project Visual Image Header */}
        <Link
          href={`/projects/${project.slug}`}
          className="block relative aspect-video w-full overflow-hidden bg-slate-950 dark:border-b dark:border-white/[0.08] border-b border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          tabIndex={-1}
          aria-hidden="true"
        >
          <Image
            src={project.imagePath}
            alt={project.imageAlt}
            width={800}
            height={450}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out motion-reduce:transform-none"
            priority={project.featured}
          />
          <div className="absolute inset-0 bg-gradient-to-t dark:from-[#090f26]/80 from-slate-900/40 via-transparent to-transparent opacity-60 pointer-events-none" />
        </Link>

        {/* Card Content Padding */}
        <div className="p-5 sm:p-6">
          {/* Top Category & Featured Badge */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border ${
                badgeColorMap[project.accentColor]
              }`}
            >
              {project.category}
            </span>
            {project.featured && (
              <span className="inline-flex items-center gap-1 text-[10px] font-mono dark:text-amber-400 text-amber-700 dark:bg-amber-500/10 bg-amber-50 px-2 py-0.5 rounded-full border dark:border-amber-500/20 border-amber-200">
                <Sparkles className="w-2.5 h-2.5" />
                <span>Featured</span>
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="text-lg sm:text-xl font-bold dark:text-white text-slate-900 group-hover:dark:text-cyan-300 group-hover:text-indigo-600 transition-colors mb-2">
            <Link
              href={`/projects/${project.slug}`}
              className="focus:outline-none focus:underline"
            >
              {project.title}
            </Link>
          </h3>

          {/* Description */}
          <p className="text-xs sm:text-sm dark:text-slate-300 text-slate-600 leading-relaxed mb-4 line-clamp-3">
            {project.shortDescription}
          </p>

          {/* Feature Highlights */}
          <div className="space-y-1.5 mb-5">
            <p className="text-[10px] font-mono uppercase tracking-wider dark:text-slate-400 text-slate-500">
              Key Capabilities:
            </p>
            {project.features.slice(0, 2).map((feat, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs dark:text-slate-300 text-slate-600">
                <Check className="w-3.5 h-3.5 dark:text-cyan-400 text-indigo-600 shrink-0 mt-0.5" />
                <span className="line-clamp-2">{feat}</span>
              </div>
            ))}
          </div>

          {/* Technology Badges */}
          <div className="flex flex-wrap gap-1.5 mb-2">
            {project.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-md text-[11px] font-mono dark:bg-white/[0.04] bg-slate-100 dark:text-slate-300 text-slate-700 border dark:border-white/[0.06] border-slate-200"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 5 && (
              <span className="px-1.5 py-0.5 rounded-md text-[10px] font-mono dark:bg-white/[0.02] bg-slate-100/80 dark:text-slate-400 text-slate-500">
                +{project.technologies.length - 5}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Action Footer */}
      <div className="p-5 sm:p-6 pt-0 border-t dark:border-white/[0.06] border-slate-200 mt-4 flex flex-wrap items-center justify-between gap-3">
        <Button
          href={`/projects/${project.slug}`}
          variant="secondary"
          size="sm"
          icon={<ArrowRight className="w-3.5 h-3.5" />}
          iconPosition="right"
          className="text-xs"
        >
          {project.audioTrack ? "Explore Project" : "View Details"}
        </Button>

        <div className="flex items-center gap-2">
          {project.liveUrl ? (
            <Button
              href={project.liveUrl}
              target={project.isInternalRoute ? undefined : "_blank"}
              rel={project.isInternalRoute ? undefined : "noopener noreferrer"}
              variant="outline"
              size="sm"
              icon={<ExternalLink className="w-3 h-3" />}
              iconPosition="right"
              className="text-xs"
            >
              Live Demo
            </Button>
          ) : (
            <span
              title="Verified demo link will be attached when deployed"
              className="text-[11px] dark:text-slate-500 text-slate-500 font-mono px-2 py-1 rounded border border-dashed dark:border-white/10 border-slate-300 select-none cursor-default"
            >
              Demo (Pending)
            </span>
          )}

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs dark:text-slate-400 text-slate-600 hover:dark:text-white hover:text-slate-900 transition-colors"
            >
              GitHub
            </a>
          ) : (
            <span
              title="Repository is private or client proprietary"
              className="text-[11px] dark:text-slate-500 text-slate-500 font-mono"
            >
              Private
            </span>
          )}
        </div>
      </div>
    </GlassCard>
  );
}

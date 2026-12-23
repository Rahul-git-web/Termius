import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  Layers,
  Code2,
  Sparkles,
  Compass,
  Lightbulb,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { PORTFOLIO_DATA } from "@/data/portfolio";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PORTFOLIO_DATA.projects.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_DATA.projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return {
    title: `${project.title} | Projects`,
    description: project.shortDescription,
  };
}

function ProjectDetailSkeleton() {
  return (
    <div className="space-y-10 animate-pulse">
      {/* Hero Card Skeleton */}
      <div className="rounded-2xl border dark:border-white/[0.08] border-slate-200 dark:bg-slate-900/60 bg-white overflow-hidden shadow-sm">
        <div className="aspect-[21/9] sm:aspect-[24/9] w-full dark:bg-slate-800/50 bg-slate-200" />
        <div className="p-6 sm:p-10 -mt-16 sm:-mt-24 relative z-10 space-y-4">
          <div className="flex gap-3">
            <div className="h-6 w-28 rounded-full dark:bg-slate-800 bg-slate-300" />
            <div className="h-6 w-36 rounded-full dark:bg-slate-800 bg-slate-300" />
          </div>
          <div className="h-10 w-2/3 rounded-lg dark:bg-slate-800 bg-slate-300" />
          <div className="h-5 w-full max-w-2xl rounded dark:bg-slate-800/80 bg-slate-200" />
          <div className="flex gap-3 pt-4 border-t dark:border-white/[0.08] border-slate-200">
            <div className="h-10 w-36 rounded-xl dark:bg-slate-800 bg-slate-300" />
            <div className="h-10 w-36 rounded-xl dark:bg-slate-800 bg-slate-300" />
          </div>
        </div>
      </div>

      {/* Main Grid Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          <div className="h-32 rounded-2xl border dark:border-white/[0.08] border-slate-200 dark:bg-slate-900/40 bg-white" />
          <div className="h-44 rounded-2xl border dark:border-white/[0.08] border-slate-200 dark:bg-slate-900/40 bg-white" />
          <div className="h-48 rounded-2xl border dark:border-white/[0.08] border-slate-200 dark:bg-slate-900/40 bg-white" />
        </div>
        <div className="lg:col-span-4 space-y-6">
          <div className="h-64 rounded-2xl border dark:border-white/[0.08] border-slate-200 dark:bg-slate-900/40 bg-white" />
        </div>
      </div>
    </div>
  );
}

async function ProjectDetailContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PORTFOLIO_DATA.projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const badgeColorMap = {
    cyan: "dark:bg-cyan-500/10 dark:text-cyan-300 dark:border-cyan-500/30 bg-cyan-50 text-cyan-800 border-cyan-200",
    purple: "dark:bg-purple-500/10 dark:text-purple-300 dark:border-purple-500/30 bg-purple-50 text-purple-800 border-purple-200",
    indigo: "dark:bg-indigo-500/10 dark:text-indigo-300 dark:border-indigo-500/30 bg-indigo-50 text-indigo-800 border-indigo-200",
    emerald: "dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/30 bg-emerald-50 text-emerald-800 border-emerald-200",
  };

  // Find related project objects
  const relatedProjects = PORTFOLIO_DATA.projects.filter((p) =>
    project.relatedProjectSlugs.includes(p.slug)
  );

  return (
    <div className="space-y-10">
      {/* Project Hero Header Card */}
      <GlassCard className="p-0 overflow-hidden relative">
        {/* Visual Banner Preview */}
        <div className="relative aspect-[21/9] sm:aspect-[24/9] w-full overflow-hidden bg-slate-950 dark:border-b dark:border-white/[0.08] border-b border-slate-200">
          <Image
            src={project.imagePath}
            alt={project.imageAlt}
            width={1200}
            height={450}
            className="w-full h-full object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t dark:from-[#090f26] dark:via-[#090f26]/60 from-slate-900/80 via-slate-900/40 to-transparent pointer-events-none" />
        </div>

        {/* Header Details */}
        <div className="p-6 sm:p-10 -mt-16 sm:-mt-24 relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span
              className={`px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider border backdrop-blur-md ${
                badgeColorMap[project.accentColor]
              }`}
            >
              {project.category}
            </span>
            {project.featured && (
              <span className="inline-flex items-center gap-1.5 text-xs font-mono dark:text-amber-400 text-amber-700 dark:bg-amber-500/10 bg-amber-50 px-3 py-1 rounded-full border dark:border-amber-500/20 border-amber-200 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Featured Project</span>
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black dark:text-white text-slate-900 tracking-tight">
            {project.title}
          </h1>

          <p className="text-sm sm:text-base dark:text-slate-300 text-slate-600 max-w-3xl leading-relaxed">
            {project.shortDescription}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t dark:border-white/[0.08] border-slate-200">
            {project.liveUrl ? (
              <Button
                href={project.liveUrl}
                target={project.isInternalRoute ? undefined : "_blank"}
                rel={project.isInternalRoute ? undefined : "noopener noreferrer"}
                variant="primary"
                size="md"
                icon={<ExternalLink className="w-4 h-4" />}
                iconPosition="right"
              >
                Launch Live Application
              </Button>
            ) : (
              <button
                disabled
                className="px-4 py-2 rounded-xl text-xs font-mono dark:bg-white/[0.04] bg-slate-100 dark:text-slate-500 text-slate-500 border border-dashed dark:border-white/10 border-slate-300 cursor-not-allowed select-none"
              >
                Live Demo (Deployment Pending)
              </button>
            )}

            {project.githubUrl ? (
              <Button href={project.githubUrl} variant="outline" size="md">
                View Source on GitHub
              </Button>
            ) : (
              <span className="text-xs font-mono dark:text-slate-500 text-slate-500 px-3 py-2 rounded-xl border dark:border-white/[0.06] border-slate-200 dark:bg-white/[0.02] bg-slate-50">
                Repository: Private / Client Work
              </span>
            )}

            {/* If Space Explorer, show direct sub-catalog jumps */}
            {project.id === "space-explorer" && (
              <div className="flex flex-wrap items-center gap-2 w-full pt-3 mt-1 border-t dark:border-white/[0.06] border-slate-200">
                <span className="text-xs font-mono dark:text-cyan-400 text-indigo-600 mr-1 flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Explore Modules:</span>
                </span>
                <Link
                  href="/planets"
                  className="text-xs px-2.5 py-1 rounded-lg dark:bg-cyan-500/10 bg-cyan-50 dark:text-cyan-300 text-cyan-800 border dark:border-cyan-500/20 border-cyan-200 hover:bg-cyan-100 transition-colors"
                >
                  Planets
                </Link>
                <Link
                  href="/galaxies"
                  className="text-xs px-2.5 py-1 rounded-lg dark:bg-purple-500/10 bg-purple-50 dark:text-purple-300 text-purple-800 border dark:border-purple-500/20 border-purple-200 hover:bg-purple-100 transition-colors"
                >
                  Galaxies
                </Link>
                <Link
                  href="/missions"
                  className="text-xs px-2.5 py-1 rounded-lg dark:bg-indigo-500/10 bg-indigo-50 dark:text-indigo-300 text-indigo-800 border dark:border-indigo-500/20 border-indigo-200 hover:bg-indigo-100 transition-colors"
                >
                  Missions
                </Link>
                <Link
                  href="/astronauts"
                  className="text-xs px-2.5 py-1 rounded-lg dark:bg-emerald-500/10 bg-emerald-50 dark:text-emerald-300 text-emerald-800 border dark:border-emerald-500/20 border-emerald-200 hover:bg-emerald-100 transition-colors"
                >
                  Astronauts
                </Link>
              </div>
            )}
          </div>
        </div>
      </GlassCard>

      {/* Main Details & Sidebar Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Full Content */}
        <div className="lg:col-span-8 space-y-8">
          {/* Problem Solved */}
          <GlassCard className="p-6 sm:p-8 space-y-3">
            <h2 className="text-base sm:text-lg font-bold dark:text-white text-slate-900 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 dark:text-amber-400 text-amber-600" />
              <span>Problem Solved &amp; Purpose</span>
            </h2>
            <p className="text-xs sm:text-sm dark:text-slate-300 text-slate-600 leading-relaxed">
              {project.problemSolved}
            </p>
          </GlassCard>

          {/* Detailed Overview */}
          <GlassCard className="p-6 sm:p-8 space-y-3">
            <h2 className="text-base sm:text-lg font-bold dark:text-white text-slate-900 flex items-center gap-2">
              <Code2 className="w-5 h-5 dark:text-cyan-400 text-indigo-600" />
              <span>Detailed Project Overview</span>
            </h2>
            <p className="text-xs sm:text-sm dark:text-slate-300 text-slate-600 leading-relaxed">
              {project.fullDescription}
            </p>
          </GlassCard>

          {/* Key Features */}
          <GlassCard className="p-6 sm:p-8 space-y-4">
            <h2 className="text-base sm:text-lg font-bold dark:text-white text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 dark:text-indigo-400 text-indigo-600" />
              <span>Key Features &amp; Capabilities</span>
            </h2>
            <div className="space-y-2.5">
              {project.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm dark:text-slate-300 text-slate-600">
                  <CheckCircle2 className="w-4 h-4 dark:text-cyan-400 text-indigo-600 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{feature}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Implementation Highlights */}
          <GlassCard className="p-6 sm:p-8 space-y-4">
            <h2 className="text-base sm:text-lg font-bold dark:text-white text-slate-900 flex items-center gap-2">
              <Layers className="w-5 h-5 dark:text-purple-400 text-purple-600" />
              <span>Implementation Highlights</span>
            </h2>
            <div className="space-y-2.5">
              {project.implementationHighlights.map((highlight, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl dark:bg-white/[0.02] bg-slate-50 border dark:border-white/[0.06] border-slate-200 dark:text-slate-300 text-slate-700 leading-relaxed shadow-sm"
                >
                  {highlight}
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Engineering Challenges & Solutions */}
          {project.challengesAndSolutions.length > 0 && (
            <GlassCard className="p-6 sm:p-8 space-y-4">
              <h2 className="text-base sm:text-lg font-bold dark:text-white text-slate-900 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 dark:text-cyan-400 text-indigo-600" />
                <span>Technical Challenges &amp; Solutions</span>
              </h2>
              <div className="space-y-4">
                {project.challengesAndSolutions.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl dark:bg-white/[0.03] bg-slate-50 border dark:border-white/[0.08] border-slate-200 space-y-2 shadow-sm"
                  >
                    <div className="flex items-start gap-2">
                      <span className="text-xs font-mono uppercase font-bold text-amber-500 shrink-0">
                        Challenge:
                      </span>
                      <p className="text-xs sm:text-sm dark:text-slate-200 text-slate-800">{item.challenge}</p>
                    </div>
                    <div className="flex items-start gap-2 pt-2 border-t dark:border-white/[0.06] border-slate-200">
                      <span className="text-xs font-mono uppercase font-bold dark:text-cyan-400 text-indigo-600 shrink-0">
                        Solution:
                      </span>
                      <p className="text-xs sm:text-sm dark:text-slate-300 text-slate-600">{item.solution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          )}

          {/* Technical Architecture Breakdown */}
          {project.architecture && (
            <GlassCard className="p-6 sm:p-8 space-y-3">
              <h2 className="text-base sm:text-lg font-bold dark:text-white text-slate-900 flex items-center gap-2">
                <Layers className="w-5 h-5 dark:text-indigo-400 text-indigo-600" />
                <span>Architecture Specification</span>
              </h2>
              <div className="space-y-2">
                {project.architecture.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl dark:bg-white/[0.02] bg-slate-50 border dark:border-white/[0.06] border-slate-200 text-xs sm:text-sm dark:text-slate-300 text-slate-700 shadow-sm"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </GlassCard>
          )}
        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <GlassCard className="p-6 space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-wider dark:text-slate-300 text-slate-800 font-mono">
              Technologies &amp; Libraries
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-mono dark:bg-white/[0.04] bg-slate-100 dark:text-slate-200 text-slate-700 border dark:border-white/10 border-slate-200 shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="pt-4 border-t dark:border-white/[0.08] border-slate-200 space-y-3 text-xs dark:text-slate-400 text-slate-600 font-mono">
              <div className="flex justify-between">
                <span>Category</span>
                <span className="dark:text-slate-200 text-slate-900 font-medium">{project.category}</span>
              </div>
              <div className="flex justify-between">
                <span>Status</span>
                <span className="dark:text-cyan-400 text-indigo-600 font-medium">Complete / Documented</span>
              </div>
              <div className="flex justify-between">
                <span>Demo Availability</span>
                <span className="dark:text-slate-300 text-slate-700">
                  {project.liveUrl ? "Live on Site" : "Demo Upon Request"}
                </span>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Related Projects Section */}
      {relatedProjects.length > 0 && (
        <div className="pt-8 border-t dark:border-white/[0.08] border-slate-200 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold dark:text-white text-slate-900">
                Related Projects
              </h2>
              <p className="text-xs sm:text-sm dark:text-slate-400 text-slate-600">
                Explore more applications and engineering works.
              </p>
            </div>
            <Link
              href="/projects"
              className="text-xs font-mono dark:text-cyan-400 text-indigo-600 hover:underline inline-flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProjects.map((rel) => (
              <ProjectCard key={rel.id} project={rel} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  return (
    <PageContainer size="default" className="py-8 sm:py-12 space-y-10">
      {/* Back button */}
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs font-mono dark:text-slate-400 text-slate-600 dark:hover:text-cyan-300 hover:text-indigo-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg p-1"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Projects</span>
        </Link>
      </div>

      <Suspense fallback={<ProjectDetailSkeleton />}>
        <ProjectDetailContent params={params} />
      </Suspense>
    </PageContainer>
  );
}

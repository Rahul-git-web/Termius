import React from "react";
import {
  ArrowRight,
  FileText,
  Send,
  Code2,
  Layers,
  Terminal,
  Cpu,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function HeroSection() {
  const { developer } = PORTFOLIO_DATA;

  const verifiedSkills = [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "HTML/CSS",
    "REST APIs",
    "Node.js",
  ];

  return (
    <section className="relative pt-6 sm:pt-12 pb-10 sm:pb-16 flex flex-col items-center text-center overflow-x-clip">
      {/* Decorative background glow spheres */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] sm:w-[600px] h-[280px] sm:h-[400px] bg-gradient-to-tr dark:from-cyan-600/15 dark:via-indigo-600/20 dark:to-purple-600/15 from-cyan-400/10 via-indigo-400/15 to-purple-400/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      {/* Available badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono dark:bg-white/[0.04] bg-indigo-50/80 dark:border-white/10 border-indigo-200/80 dark:text-slate-300 text-slate-700 mb-6 backdrop-blur-md">
        <span className="w-2 h-2 rounded-full dark:bg-cyan-400 bg-indigo-600 animate-pulse" />
        <span className="dark:text-cyan-300 text-indigo-700 font-semibold">{developer.role}</span>
        <span className="dark:text-slate-500 text-slate-400">•</span>
        <span>Portfolio</span>
      </div>

      {/* Developer Name & Role */}
      <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight dark:text-white text-slate-900 mb-4">
        Hi, I&apos;m{" "}
        <span className="bg-clip-text text-transparent dark:bg-gradient-to-r dark:from-cyan-400 dark:via-indigo-300 dark:to-purple-400 bg-gradient-to-r from-cyan-600 via-indigo-600 to-purple-600">
          {developer.name}
        </span>
      </h1>

      {/* Hero Headline */}
      <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold dark:text-slate-200 text-slate-700 tracking-tight max-w-3xl mb-5">
        {developer.heroHeadline}
      </h2>

      {/* Hero Description */}
      <p className="dark:text-slate-300 text-slate-600 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed mb-8">
        {developer.heroDescription}
      </p>

      {/* Verified Specialization Tags */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10 max-w-2xl">
        <span className="text-xs uppercase tracking-wider dark:text-slate-400 text-slate-500 font-mono mr-1">
          Specializing in:
        </span>
        {verifiedSkills.map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-1 rounded-lg text-xs font-mono dark:bg-white/[0.04] dark:border-white/[0.08] dark:text-slate-200 bg-white border-slate-200/90 text-slate-700 shadow-sm hover:border-cyan-500/30 transition-colors"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* CTA Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
        <Button
          href="/projects"
          variant="primary"
          size="lg"
          icon={<ArrowRight className="w-4 h-4" />}
          iconPosition="right"
          className="w-full sm:w-auto shadow-indigo-500/25"
        >
          View My Projects
        </Button>

        <Button
          href="/contact"
          variant="outline"
          size="lg"
          icon={<Send className="w-4 h-4" />}
          iconPosition="right"
          className="w-full sm:w-auto"
        >
          Contact Me
        </Button>

        {/* Working Resume Request CTA */}
        <Button
          href="/contact?subject=Resume+Request+-+Rahul+Yadav"
          variant="secondary"
          size="lg"
          icon={<FileText className="w-4 h-4 text-cyan-400" />}
          iconPosition="left"
          className="w-full sm:w-auto dark:border-white/20 border-slate-300 hover:border-cyan-400/50 group"
          title="Request an updated copy of Rahul Yadav's resume"
        >
          <span>Resume</span>
          <span className="text-xs dark:text-slate-400 text-slate-500 font-normal ml-1 font-mono">
            (Upon Request)
          </span>
        </Button>
      </div>

      {/* Quick Core Pillars Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14 sm:mt-18 w-full max-w-6xl text-left">
        <GlassCard hoverEffect glow="cyan" className="p-5 flex flex-col justify-between">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-3">
            <Code2 className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold dark:text-white text-slate-900 mb-1">Frontend Engineering</h3>
          <p className="text-xs dark:text-slate-400 text-slate-600 leading-relaxed">
            Component-driven interfaces with React, Next.js, TypeScript, and Tailwind CSS.
          </p>
        </GlassCard>

        <GlassCard hoverEffect glow="indigo" className="p-5 flex flex-col justify-between">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-3">
            <Terminal className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold dark:text-white text-slate-900 mb-1">Backend & REST APIs</h3>
          <p className="text-xs dark:text-slate-400 text-slate-600 leading-relaxed">
            Scalable REST APIs with Node.js, Express, strict parameter validation, and pagination.
          </p>
        </GlassCard>

        <GlassCard hoverEffect glow="purple" className="p-5 flex flex-col justify-between">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-3">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold dark:text-white text-slate-900 mb-1">Database Architecture</h3>
          <p className="text-xs dark:text-slate-400 text-slate-600 leading-relaxed">
            Type-safe relational data schemas with MySQL, PostgreSQL, and Prisma ORM.
          </p>
        </GlassCard>

        <GlassCard hoverEffect glow="cyan" className="p-5 flex flex-col justify-between">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-3">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold dark:text-white text-slate-900 mb-1">AI & Synthetic Media</h3>
          <p className="text-xs dark:text-slate-400 text-slate-600 leading-relaxed">
            Interactive AI assistants and video synthesis tooling workflows.
          </p>
        </GlassCard>
      </div>
    </section>
  );
}

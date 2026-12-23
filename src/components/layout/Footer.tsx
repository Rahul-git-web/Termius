import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NAV_LINKS, APP_NAME } from "@/lib/constants";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { TermiusLogo } from "@/components/ui/TermiusLogo";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="relative z-10 border-t dark:border-white/[0.08] border-slate-200 dark:bg-[#020617]/80 bg-white/80 backdrop-blur-xl mt-auto transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand info */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center group">
              <TermiusLogo size="sm" />
            </Link>
            <p className="dark:text-slate-400 text-slate-600 text-sm max-w-sm leading-relaxed">
              Full Stack Developer specializing in React, Next.js, TypeScript,
              Node.js, and modern full-stack web applications.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono dark:bg-cyan-500/10 bg-indigo-50 dark:text-cyan-400 text-indigo-700 dark:border-cyan-500/20 border-indigo-200">
              <span className="w-2 h-2 rounded-full dark:bg-cyan-400 bg-indigo-600 animate-pulse" />
              <span>Available for Full Stack Opportunities</span>
            </div>
          </div>

          {/* Quick Portfolio Navigation */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider dark:text-slate-300 text-slate-800 font-mono">
              Portfolio
            </h3>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="dark:text-slate-400 dark:hover:text-cyan-300 text-slate-600 hover:text-indigo-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Featured Projects Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider dark:text-slate-300 text-slate-800 font-mono">
              Featured Projects
            </h3>
            <ul className="space-y-2 text-sm">
              {PORTFOLIO_DATA.projects.slice(0, 4).map((project) => (
                <li key={project.id}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="dark:text-slate-400 dark:hover:text-indigo-300 text-slate-600 hover:text-indigo-600 transition-colors flex items-center gap-1 group"
                  >
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/projects"
                  className="dark:text-cyan-400 text-indigo-600 dark:hover:text-cyan-300 hover:text-indigo-800 font-medium text-xs flex items-center gap-1 mt-1"
                >
                  <span>View All Projects →</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom divider and copyright */}
        <div className="mt-12 pt-8 border-t dark:border-white/[0.06] border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs dark:text-slate-500 text-slate-600">
          <p>
            © {currentYear} {APP_NAME}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span>Built with Next.js 16, React 19 & Tailwind CSS v4</span>
            <span className="hidden sm:inline">•</span>
            <span className="dark:text-cyan-500/80 text-indigo-600 font-mono">Cosmic Design System</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import React from "react";
import { Search, X } from "lucide-react";

export type ProjectCategoryFilter =
  | "All"
  | "Full Stack"
  | "Frontend"
  | "AI & Integration"
  | "Web App";

export interface ProjectFiltersProps {
  categories: ProjectCategoryFilter[];
  activeCategory: ProjectCategoryFilter;
  onSelectCategory: (category: ProjectCategoryFilter) => void;
  searchTerm: string;
  onSearchChange: (search: string) => void;
  totalResults: number;
  totalProjects: number;
  onReset: () => void;
}

export function ProjectFilters({
  categories,
  activeCategory,
  onSelectCategory,
  searchTerm,
  onSearchChange,
  totalResults,
  totalProjects,
  onReset,
}: ProjectFiltersProps) {
  const isFiltered = activeCategory !== "All" || searchTerm.trim().length > 0;

  return (
    <div className="space-y-4">
      {/* Search Input Bar & Category Tabs */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <label htmlFor="project-search" className="sr-only">
            Search projects by name, technology, or keywords
          </label>
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="project-search"
            type="text"
            placeholder="Search projects or tech..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-9 py-2.5 rounded-xl dark:bg-white/[0.04] bg-white border dark:border-white/10 border-slate-300 dark:text-white text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none dark:focus:border-cyan-400 focus:border-indigo-500 focus:ring-1 dark:focus:ring-cyan-400 focus:ring-indigo-500 transition-all shadow-sm"
          />
          {searchTerm && (
            <button
              onClick={() => onSearchChange("")}
              aria-label="Clear search text"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:dark:text-white hover:text-slate-900 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl dark:bg-white/[0.03] bg-slate-100/80 border dark:border-white/[0.08] border-slate-200/90">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? "dark:bg-cyan-500/20 dark:text-cyan-300 dark:border-cyan-500/40 bg-white text-indigo-700 border border-indigo-200 shadow-sm"
                    : "dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/[0.05] text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Result Count & Reset Filters Banner */}
      <div className="flex items-center justify-between text-xs font-mono dark:text-slate-400 text-slate-600 px-1">
        <div>
          <span>
            Showing <strong className="dark:text-white text-slate-900">{totalResults}</strong> of{" "}
            {totalProjects} projects
          </span>
          {isFiltered && (
            <span className="ml-2 dark:text-cyan-400 text-indigo-600">
              ({activeCategory !== "All" ? `Category: ${activeCategory}` : ""}
              {activeCategory !== "All" && searchTerm ? ", " : ""}
              {searchTerm ? `Search: "${searchTerm}"` : ""})
            </span>
          )}
        </div>

        {isFiltered && (
          <button
            onClick={onReset}
            className="dark:text-cyan-400 text-indigo-600 dark:hover:text-cyan-300 hover:text-indigo-800 hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <X className="w-3 h-3" />
            <span>Reset filters</span>
          </button>
        )}
      </div>
    </div>
  );
}

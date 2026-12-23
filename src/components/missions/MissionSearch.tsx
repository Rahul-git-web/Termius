"use client";

import React from "react";
import { Search, X } from "lucide-react";

interface MissionSearchProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  onClear: () => void;
}

export function MissionSearch({
  searchQuery,
  onSearchChange,
  onClear,
}: MissionSearchProps) {
  return (
    <div className="relative w-full lg:max-w-md">
      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
        <Search className="w-4 h-4" />
      </div>
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search missions by name, agency, target, or rocket..."
        className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-slate-200 placeholder:text-slate-500 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all font-sans"
      />
      {searchQuery && (
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear search query"
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

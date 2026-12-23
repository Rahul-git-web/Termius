import React from "react";
import { Search, X } from "lucide-react";

interface PlanetSearchProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onClear: () => void;
}

export function PlanetSearch({
  searchQuery,
  onSearchChange,
  onClear,
}: PlanetSearchProps) {
  return (
    <div className="relative w-full max-w-md">
      <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Filter planets by name (e.g. Earth, Mars, Jupiter)..."
        aria-label="Filter planets by name"
        className="w-full py-2.5 pl-10 pr-9 rounded-xl bg-[#090f26]/80 backdrop-blur-md border border-white/10 hover:border-white/20 focus:border-cyan-400 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none transition-all"
      />
      {searchQuery && (
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear search input"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

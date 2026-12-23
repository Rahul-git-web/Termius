import { Search, X } from "lucide-react";

interface AstronautSearchProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function AstronautSearch({ searchQuery, onSearchChange }: AstronautSearchProps) {
  return (
    <div className="relative w-full">
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
        <Search className="h-4 w-4" />
      </div>
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search astronauts by name, nationality, agency, or role..."
        className="w-full rounded-xl border border-slate-800 bg-slate-900/60 py-2.5 pl-10 pr-10 text-sm text-slate-100 placeholder-slate-500 backdrop-blur-sm transition-all focus:border-cyan-500/50 focus:bg-slate-900/90 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
        aria-label="Search astronauts"
      />
      {searchQuery && (
        <button
          onClick={() => onSearchChange("")}
          className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-slate-200 transition-colors"
          title="Clear search"
          aria-label="Clear search input"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

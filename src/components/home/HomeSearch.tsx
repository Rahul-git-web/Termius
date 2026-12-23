"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, X, Compass, Globe, Orbit, Rocket, UserCheck, ArrowRight } from "lucide-react";

interface SearchItem {
  id: string;
  title: string;
  category: "Planet" | "Galaxy" | "Mission" | "Astronaut" | "Archive";
  description: string;
  href: string;
}

const SEARCH_CATALOG: SearchItem[] = [
  // Planets
  { id: "earth", title: "Earth", category: "Planet", description: "Terrestrial world harboring life and surface oceans", href: "/planets/earth" },
  { id: "mars", title: "Mars", category: "Planet", description: "The Red Planet with iron oxide soil and polar caps", href: "/planets/mars" },
  { id: "jupiter", title: "Jupiter", category: "Planet", description: "Largest gas giant with the Great Red Spot storm", href: "/planets/jupiter" },
  { id: "saturn", title: "Saturn", category: "Planet", description: "Gas giant with prominent icy ring structures", href: "/planets/saturn" },
  { id: "mercury", title: "Mercury", category: "Planet", description: "Innermost terrestrial world with extreme temperatures", href: "/planets/mercury" },
  { id: "venus", title: "Venus", category: "Planet", description: "Terrestrial planet with dense greenhouse atmosphere", href: "/planets/venus" },

  // Galaxies
  { id: "milky-way", title: "Milky Way", category: "Galaxy", description: "Barred spiral galaxy containing our Solar System", href: "/galaxies/milky-way" },
  { id: "andromeda", title: "Andromeda (M31)", category: "Galaxy", description: "Nearest major spiral galaxy in the Local Group", href: "/galaxies/andromeda" },
  { id: "triangulum", title: "Triangulum (M33)", category: "Galaxy", description: "Spiral galaxy located 2.7 million light-years away", href: "/galaxies/triangulum" },

  // Missions
  { id: "apollo-11", title: "Apollo 11", category: "Mission", description: "First crewed lunar landing in July 1969", href: "/missions/apollo-11" },
  { id: "artemis-ii", title: "Artemis Program", category: "Mission", description: "Next-generation lunar return and deep space voyage", href: "/missions/artemis-ii" },
  { id: "voyager-1", title: "Voyager 1", category: "Mission", description: "Interstellar probe traversing beyond the heliopause", href: "/missions/voyager-1" },
  { id: "curiosity", title: "Curiosity Rover", category: "Mission", description: "Mars Science Laboratory exploring Gale Crater", href: "/missions/curiosity" },

  // Astronauts
  { id: "neil-armstrong", title: "Neil Armstrong", category: "Astronaut", description: "Apollo 11 commander and first person on the Moon", href: "/astronauts/neil-armstrong" },
  { id: "yuri-gagarin", title: "Yuri Gagarin", category: "Astronaut", description: "First human in space on Vostok 1 (1961)", href: "/astronauts/yuri-gagarin" },
  { id: "peggy-whitson", title: "Peggy Whitson", category: "Astronaut", description: "Astronaut with over 675 cumulative days in space", href: "/astronauts/peggy-whitson" },

  // Sections
  { id: "all-planets", title: "Planets Directory", category: "Archive", description: "Browse all eight solar planetary systems", href: "/planets" },
  { id: "all-galaxies", title: "Galaxies Directory", category: "Archive", description: "Explore deep space spiral and elliptical galaxies", href: "/galaxies" },
  { id: "all-missions", title: "Missions Directory", category: "Archive", description: "Survey historic and active space voyages", href: "/missions" },
  { id: "all-astronauts", title: "Astronauts Directory", category: "Archive", description: "Explore crew manifest and flight records", href: "/astronauts" },
];

export function HomeSearch() {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const filteredItems = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];
    return SEARCH_CATALOG.filter(
      (item) =>
        item.title.toLowerCase().includes(trimmed) ||
        item.description.toLowerCase().includes(trimmed) ||
        item.category.toLowerCase().includes(trimmed)
    ).slice(0, 5);
  }, [query]);

  const categoryIcons: Record<SearchItem["category"], React.ReactNode> = {
    Planet: <Globe className="w-4 h-4 text-cyan-400" />,
    Galaxy: <Orbit className="w-4 h-4 text-indigo-400" />,
    Mission: <Rocket className="w-4 h-4 text-purple-400" />,
    Astronaut: <UserCheck className="w-4 h-4 text-emerald-400" />,
    Archive: <Compass className="w-4 h-4 text-amber-400" />,
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto z-20">
      {/* Search Input Container */}
      <div
        className={`relative flex items-center w-full rounded-2xl bg-[#090f26]/80 backdrop-blur-md border transition-all duration-200 ${
          isFocused
            ? "border-cyan-400/60 shadow-[0_0_25px_-5px_rgba(56,189,248,0.3)]"
            : "border-white/10 hover:border-white/20"
        }`}
      >
        <Search className="w-5 h-5 text-slate-400 ml-4 shrink-0 pointer-events-none" />

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          placeholder="Search planets, galaxies, missions, or astronauts..."
          aria-label="Search Space Explorer catalog"
          className="w-full py-3.5 pl-3 pr-10 bg-transparent text-sm sm:text-base text-slate-100 placeholder:text-slate-500 focus:outline-none"
        />

        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search input"
            className="p-2 text-slate-400 hover:text-white mr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Instant Search Suggestions Popover */}
      {isFocused && query.trim().length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 rounded-2xl bg-[#090f26]/95 backdrop-blur-xl border border-white/15 shadow-2xl p-2 z-30 overflow-hidden animate-in fade-in duration-150">
          {filteredItems.length > 0 ? (
            <div className="flex flex-col gap-1">
              <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 font-mono">
                Catalog Matches
              </div>
              {filteredItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/[0.06] transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-1.5 rounded-lg bg-white/[0.04] border border-white/10 shrink-0">
                      {categoryIcons[item.category]}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-sm font-semibold text-slate-100 group-hover:text-cyan-300 transition-colors truncate">
                        {item.title}
                      </span>
                      <span className="text-xs text-slate-400 truncate">
                        {item.description}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 ml-3">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/[0.05] text-slate-400 border border-white/[0.08]">
                      {item.category}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center text-sm text-slate-400">
              <p className="font-medium text-slate-300">
                No celestial objects found matching &quot;{query}&quot;.
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Try searching for &quot;Earth&quot;, &quot;Mars&quot;, &quot;Apollo&quot;, or &quot;Andromeda&quot;.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

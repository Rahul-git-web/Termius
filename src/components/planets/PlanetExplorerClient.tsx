"use client";

import React, { useState, useMemo } from "react";
import { PlanetData } from "@/types";
import { PlanetSearch } from "@/components/planets/PlanetSearch";
import { PlanetFilters, FilterCategory } from "@/components/planets/PlanetFilters";
import { PlanetGrid } from "@/components/planets/PlanetGrid";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { RotateCcw } from "lucide-react";

interface PlanetExplorerClientProps {
  initialPlanets: PlanetData[];
}

export function PlanetExplorerClient({
  initialPlanets,
}: PlanetExplorerClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<FilterCategory>("All");

  const counts = useMemo(() => {
    return {
      all: initialPlanets.length,
      terrestrial: initialPlanets.filter((p) => p.type === "Terrestrial").length,
      gasGiant: initialPlanets.filter((p) => p.type === "Gas Giant").length,
      iceGiant: initialPlanets.filter((p) => p.type === "Ice Giant").length,
    };
  }, [initialPlanets]);

  const filteredPlanets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return initialPlanets.filter((planet) => {
      const matchesSearch =
        !q ||
        planet.name.toLowerCase().includes(q) ||
        planet.description.toLowerCase().includes(q) ||
        planet.type.toLowerCase().includes(q);

      const matchesType =
        selectedType === "All" || planet.type === selectedType;

      return matchesSearch && matchesType;
    });
  }, [initialPlanets, searchQuery, selectedType]);

  const isFiltered = searchQuery.trim().length > 0 || selectedType !== "All";

  const handleReset = () => {
    setSearchQuery("");
    setSelectedType("All");
  };

  return (
    <div className="space-y-8">
      {/* Search & Filter Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-sm">
        <PlanetSearch
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onClear={() => setSearchQuery("")}
        />

        <div className="flex flex-wrap items-center gap-3">
          <PlanetFilters
            selectedType={selectedType}
            onSelectType={setSelectedType}
            counts={counts}
          />

          {isFiltered && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleReset}
              icon={<RotateCcw className="w-3.5 h-3.5" />}
              iconPosition="left"
              className="text-xs text-slate-400 hover:text-white"
            >
              Reset
            </Button>
          )}
        </div>
      </div>

      {/* Grid or Empty State */}
      {filteredPlanets.length > 0 ? (
        <PlanetGrid planets={filteredPlanets} />
      ) : (
        <GlassCard className="p-12 text-center flex flex-col items-center justify-center space-y-4 max-w-lg mx-auto">
          <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-400">
            <RotateCcw className="w-6 h-6 text-slate-500" />
          </div>
          <h2 className="text-xl font-bold text-slate-100">No Planetary Worlds Found</h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
            No celestial bodies matched your criteria &quot;{searchQuery}&quot; in the &quot;{selectedType}&quot; category.
          </p>
          <Button variant="secondary" size="sm" onClick={handleReset}>
            Clear Filters &amp; View All 8 Planets
          </Button>
        </GlassCard>
      )}
    </div>
  );
}

"use client";

import React, { useState, useMemo } from "react";
import { GalaxyData } from "@/types";
import { GalaxySearch } from "@/components/galaxies/GalaxySearch";
import { GalaxyFilters, GalaxyFilterCategory } from "@/components/galaxies/GalaxyFilters";
import { GalaxyCard } from "@/components/galaxies/GalaxyCard";
import { GalaxyGrid } from "@/components/galaxies/GalaxyGrid";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { RotateCcw } from "lucide-react";

interface GalaxyExplorerClientProps {
  initialGalaxies: GalaxyData[];
}

export function GalaxyExplorerClient({
  initialGalaxies,
}: GalaxyExplorerClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<GalaxyFilterCategory>("All");

  const counts = useMemo(() => {
    return {
      all: initialGalaxies.length,
      barredSpiral: initialGalaxies.filter((g) => g.galaxyType === "Barred Spiral").length,
      grandDesign: initialGalaxies.filter((g) => g.galaxyType === "Grand Design Spiral").length,
      spiral: initialGalaxies.filter((g) => g.galaxyType === "Spiral").length,
      elliptical: initialGalaxies.filter((g) => g.galaxyType === "Elliptical").length,
      lenticular: initialGalaxies.filter((g) => g.galaxyType === "Lenticular").length,
      irregular: initialGalaxies.filter((g) => g.galaxyType === "Irregular").length,
    };
  }, [initialGalaxies]);

  const filteredGalaxies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return initialGalaxies.filter((galaxy) => {
      const matchesSearch =
        !q ||
        galaxy.name.toLowerCase().includes(q) ||
        (galaxy.alternateName && galaxy.alternateName.toLowerCase().includes(q)) ||
        galaxy.description.toLowerCase().includes(q) ||
        galaxy.constellation.toLowerCase().includes(q) ||
        galaxy.galaxyType.toLowerCase().includes(q);

      const matchesType =
        selectedType === "All" || galaxy.galaxyType === selectedType;

      return matchesSearch && matchesType;
    });
  }, [initialGalaxies, searchQuery, selectedType]);

  const isFiltered = searchQuery.trim().length > 0 || selectedType !== "All";

  const handleReset = () => {
    setSearchQuery("");
    setSelectedType("All");
  };

  return (
    <div className="space-y-8">
      {/* Search & Filter Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-sm">
        <GalaxySearch
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onClear={() => setSearchQuery("")}
        />

        <div className="flex flex-wrap items-center gap-3">
          <GalaxyFilters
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
              Reset Filters
            </Button>
          )}
        </div>
      </div>

      {/* Filter Status Summary */}
      <div className="flex items-center justify-between text-xs text-slate-400 font-mono px-1">
        <span>
          Showing <strong>{filteredGalaxies.length}</strong> of{" "}
          <strong>{initialGalaxies.length}</strong> cataloged systems
        </span>
        {isFiltered && (
          <span className="text-indigo-400">
            Active filters: {selectedType !== "All" ? `Type: ${selectedType}` : ""}{" "}
            {searchQuery ? `"${searchQuery}"` : ""}
          </span>
        )}
      </div>

      {/* Grid or Empty Results */}
      {filteredGalaxies.length > 0 ? (
        <GalaxyGrid>
          {filteredGalaxies.map((galaxy) => (
            <GalaxyCard key={galaxy.id} galaxy={galaxy} />
          ))}
        </GalaxyGrid>
      ) : (
        <GlassCard className="p-12 text-center space-y-4">
          <div className="w-12 h-12 mx-auto rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-400">
            <RotateCcw className="w-5 h-5 text-indigo-400" />
          </div>
          <h3 className="text-lg font-bold text-slate-200">
            No Extragalactic Systems Match Your Query
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
            No systems were found matching &quot;{searchQuery}&quot; in the current {selectedType} category.
            Try clearing filters or broadening search parameters.
          </p>
          <div className="pt-2">
            <Button variant="secondary" size="sm" onClick={handleReset}>
              Reset Search &amp; Show All Systems
            </Button>
          </div>
        </GlassCard>
      )}
    </div>
  );
}

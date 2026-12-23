import React from "react";
import { PlanetType } from "@/types";

export type FilterCategory = "All" | PlanetType;

interface PlanetFiltersProps {
  selectedType: FilterCategory;
  onSelectType: (type: FilterCategory) => void;
  counts: {
    all: number;
    terrestrial: number;
    gasGiant: number;
    iceGiant: number;
  };
}

export function PlanetFilters({
  selectedType,
  onSelectType,
  counts,
}: PlanetFiltersProps) {
  const options: { label: string; value: FilterCategory; count: number }[] = [
    { label: "All Planets", value: "All", count: counts.all },
    { label: "Terrestrial Worlds", value: "Terrestrial", count: counts.terrestrial },
    { label: "Gas Giants", value: "Gas Giant", count: counts.gasGiant },
    { label: "Ice Giants", value: "Ice Giant", count: counts.iceGiant },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2">
      {options.map((opt) => {
        const isActive = selectedType === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onSelectType(opt.value)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
              isActive
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_15px_-3px_rgba(56,189,248,0.3)]"
                : "bg-white/[0.04] text-slate-400 hover:text-white border border-white/[0.08] hover:border-white/15"
            }`}
          >
            {opt.label} ({opt.count})
          </button>
        );
      })}
    </div>
  );
}

"use client";

import React from "react";

export type GalaxyFilterCategory =
  | "All"
  | "Spiral"
  | "Barred Spiral"
  | "Grand Design Spiral"
  | "Elliptical"
  | "Lenticular"
  | "Irregular";

interface GalaxyFiltersProps {
  selectedType: GalaxyFilterCategory;
  onSelectType: (category: GalaxyFilterCategory) => void;
  counts: Record<string, number>;
}

export function GalaxyFilters({
  selectedType,
  onSelectType,
  counts,
}: GalaxyFiltersProps) {
  const categories: { label: string; value: GalaxyFilterCategory; countKey: string }[] = [
    { label: "All Galaxies", value: "All", countKey: "all" },
    { label: "Barred Spiral", value: "Barred Spiral", countKey: "barredSpiral" },
    { label: "Grand Design", value: "Grand Design Spiral", countKey: "grandDesign" },
    { label: "Spiral", value: "Spiral", countKey: "spiral" },
    { label: "Elliptical", value: "Elliptical", countKey: "elliptical" },
    { label: "Lenticular", value: "Lenticular", countKey: "lenticular" },
    { label: "Irregular", value: "Irregular", countKey: "irregular" },
  ];

  return (
    <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white/[0.02] border border-white/[0.06]">
      {categories.map((cat) => {
        const isSelected = selectedType === cat.value;
        const count = counts[cat.countKey] ?? 0;

        // Skip categories with 0 count when filtering
        if (count === 0 && cat.value !== "All") return null;

        return (
          <button
            key={cat.value}
            type="button"
            onClick={() => onSelectType(cat.value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
              isSelected
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]"
            }`}
          >
            <span>{cat.label}</span>
            <span
              className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                isSelected
                  ? "bg-indigo-900/80 text-indigo-200"
                  : "bg-white/[0.06] text-slate-400"
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}

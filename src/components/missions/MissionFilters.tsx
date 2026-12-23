"use client";

import React from "react";
import { MissionStatus } from "@/types";

export type StatusFilterOption = "All" | MissionStatus;
export type AgencyFilterOption = "All" | "NASA" | "ISRO" | "International";

interface MissionFiltersProps {
  selectedStatus: StatusFilterOption;
  onSelectStatus: (status: StatusFilterOption) => void;
  selectedAgency: AgencyFilterOption;
  onSelectAgency: (agency: AgencyFilterOption) => void;
  statusCounts: Record<string, number>;
  agencyCounts: Record<string, number>;
}

export function MissionFilters({
  selectedStatus,
  onSelectStatus,
  selectedAgency,
  onSelectAgency,
  statusCounts,
  agencyCounts,
}: MissionFiltersProps) {
  const statusOptions: { label: string; value: StatusFilterOption; countKey: string }[] = [
    { label: "All Status", value: "All", countKey: "all" },
    { label: "Active", value: "Active", countKey: "active" },
    { label: "Completed", value: "Completed", countKey: "completed" },
    { label: "Planned", value: "Planned", countKey: "planned" },
  ];

  const agencyOptions: { label: string; value: AgencyFilterOption; countKey: string }[] = [
    { label: "All Agencies", value: "All", countKey: "all" },
    { label: "NASA", value: "NASA", countKey: "nasa" },
    { label: "ISRO", value: "ISRO", countKey: "isro" },
    { label: "International", value: "International", countKey: "international" },
  ];

  return (
    <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
      {/* Status Filter Pills */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white/[0.02] border border-white/[0.06]">
        {statusOptions.map((opt) => {
          const isSelected = selectedStatus === opt.value;
          const count = statusCounts[opt.countKey] ?? 0;

          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onSelectStatus(opt.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                isSelected
                  ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]"
              }`}
            >
              <span>{opt.label}</span>
              <span
                className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                  isSelected
                    ? "bg-purple-950 text-purple-200"
                    : "bg-white/[0.06] text-slate-400"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Agency Filter Pills */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white/[0.02] border border-white/[0.06]">
        {agencyOptions.map((opt) => {
          const isSelected = selectedAgency === opt.value;
          const count = agencyCounts[opt.countKey] ?? 0;

          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onSelectAgency(opt.value)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                isSelected
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]"
              }`}
            >
              <span>{opt.label}</span>
              <span
                className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                  isSelected
                    ? "bg-indigo-950 text-indigo-200"
                    : "bg-white/[0.06] text-slate-400"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

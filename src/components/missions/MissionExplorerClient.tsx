"use client";

import React, { useState, useMemo } from "react";
import { MissionData } from "@/types";
import { MissionSearch } from "@/components/missions/MissionSearch";
import {
  MissionFilters,
  StatusFilterOption,
  AgencyFilterOption,
} from "@/components/missions/MissionFilters";
import { MissionCard } from "@/components/missions/MissionCard";
import { MissionGrid } from "@/components/missions/MissionGrid";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { RotateCcw } from "lucide-react";

interface MissionExplorerClientProps {
  initialMissions: MissionData[];
}

export function MissionExplorerClient({
  initialMissions,
}: MissionExplorerClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<StatusFilterOption>("All");
  const [selectedAgency, setSelectedAgency] = useState<AgencyFilterOption>("All");

  const statusCounts = useMemo(() => {
    return {
      all: initialMissions.length,
      active: initialMissions.filter((m) => m.status === "Active").length,
      completed: initialMissions.filter((m) => m.status === "Completed").length,
      planned: initialMissions.filter((m) => m.status === "Planned").length,
    };
  }, [initialMissions]);

  const agencyCounts = useMemo(() => {
    return {
      all: initialMissions.length,
      nasa: initialMissions.filter((m) => m.agencyCategory === "NASA").length,
      isro: initialMissions.filter((m) => m.agencyCategory === "ISRO").length,
      international: initialMissions.filter((m) => m.agencyCategory === "International").length,
    };
  }, [initialMissions]);

  const filteredMissions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return initialMissions.filter((mission) => {
      const matchesSearch =
        !q ||
        mission.name.toLowerCase().includes(q) ||
        (mission.alternateName && mission.alternateName.toLowerCase().includes(q)) ||
        mission.agency.toLowerCase().includes(q) ||
        mission.destination.toLowerCase().includes(q) ||
        mission.launchVehicle.toLowerCase().includes(q) ||
        mission.description.toLowerCase().includes(q);

      const matchesStatus =
        selectedStatus === "All" || mission.status === selectedStatus;

      const matchesAgency =
        selectedAgency === "All" || mission.agencyCategory === selectedAgency;

      return matchesSearch && matchesStatus && matchesAgency;
    });
  }, [initialMissions, searchQuery, selectedStatus, selectedAgency]);

  const isFiltered =
    searchQuery.trim().length > 0 ||
    selectedStatus !== "All" ||
    selectedAgency !== "All";

  const handleReset = () => {
    setSearchQuery("");
    setSelectedStatus("All");
    setSelectedAgency("All");
  };

  return (
    <div className="space-y-8">
      {/* Search & Filter Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-sm">
        <MissionSearch
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onClear={() => setSearchQuery("")}
        />

        <div className="flex flex-wrap items-center gap-3">
          <MissionFilters
            selectedStatus={selectedStatus}
            onSelectStatus={setSelectedStatus}
            selectedAgency={selectedAgency}
            onSelectAgency={setSelectedAgency}
            statusCounts={statusCounts}
            agencyCounts={agencyCounts}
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
          Showing <strong>{filteredMissions.length}</strong> of{" "}
          <strong>{initialMissions.length}</strong> documented missions
        </span>
        {isFiltered && (
          <span className="text-purple-400">
            Active filters: {selectedStatus !== "All" ? `Status: ${selectedStatus}` : ""}{" "}
            {selectedAgency !== "All" ? `Agency: ${selectedAgency}` : ""}{" "}
            {searchQuery ? `"${searchQuery}"` : ""}
          </span>
        )}
      </div>

      {/* Grid or Empty Results */}
      {filteredMissions.length > 0 ? (
        <MissionGrid>
          {filteredMissions.map((mission) => (
            <MissionCard key={mission.id} mission={mission} />
          ))}
        </MissionGrid>
      ) : (
        <GlassCard className="p-12 text-center space-y-4">
          <div className="w-12 h-12 mx-auto rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-400">
            <RotateCcw className="w-5 h-5 text-purple-400" />
          </div>
          <h3 className="text-lg font-bold text-slate-200">
            No Space Missions Match Your Search Criteria
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
            No missions were found matching &quot;{searchQuery}&quot; with the selected filters.
            Try resetting your agency or status filters to view the full mission manifest.
          </p>
          <div className="pt-2">
            <Button variant="secondary" size="sm" onClick={handleReset}>
              Reset Filters &amp; View All Expeditions
            </Button>
          </div>
        </GlassCard>
      )}
    </div>
  );
}

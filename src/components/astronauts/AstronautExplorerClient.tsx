"use client";

import { useState, useMemo } from "react";
import { UserX, RefreshCw } from "lucide-react";
import { AstronautData } from "@/types";
import { AstronautHero } from "./AstronautHero";
import { AstronautSearch } from "./AstronautSearch";
import { AstronautFilters } from "./AstronautFilters";
import { AstronautGrid } from "./AstronautGrid";

interface AstronautExplorerClientProps {
  initialAstronauts: AstronautData[];
}

export function AstronautExplorerClient({ initialAstronauts }: AstronautExplorerClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAgency, setSelectedAgency] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");

  // Dynamic filter options with counts
  const agencyOptions = useMemo(() => {
    const counts: Record<string, number> = {
      all: initialAstronauts.length,
      NASA: 0,
      "Soviet / Roscosmos": 0,
      ISRO: 0,
      CSA: 0,
    };

    initialAstronauts.forEach((a) => {
      if (a.agencyCategory in counts) {
        counts[a.agencyCategory] = (counts[a.agencyCategory] || 0) + 1;
      }
    });

    return [
      { key: "all", label: "All Agencies", count: counts.all },
      { key: "NASA", label: "NASA", count: counts.NASA || 0 },
      { key: "Soviet / Roscosmos", label: "Soviet / CCCP", count: counts["Soviet / Roscosmos"] || 0 },
      { key: "ISRO", label: "ISRO", count: counts.ISRO || 0 },
      { key: "CSA", label: "CSA", count: counts.CSA || 0 },
    ];
  }, [initialAstronauts]);

  const statusOptions = useMemo(() => {
    const counts: Record<string, number> = {
      all: initialAstronauts.length,
      Active: 0,
      Historical: 0,
      Deceased: 0,
    };

    initialAstronauts.forEach((a) => {
      counts[a.status] = (counts[a.status] || 0) + 1;
    });

    return [
      { key: "all", label: "All Status", count: counts.all },
      { key: "Active", label: "Active", count: counts.Active || 0 },
      { key: "Historical", label: "Living Pioneers", count: counts.Historical || 0 },
      { key: "Deceased", label: "Historic Legacy", count: counts.Deceased || 0 },
    ];
  }, [initialAstronauts]);

  // Telemetry counts
  const activeCount = useMemo(() => {
    return initialAstronauts.filter((a) => a.status === "Active").length;
  }, [initialAstronauts]);

  const evaPioneersCount = useMemo(() => {
    return initialAstronauts.filter((a) => (a.spacewalkCount ?? 0) > 0).length;
  }, [initialAstronauts]);

  // Combined filtering
  const filteredAstronauts = useMemo(() => {
    return initialAstronauts.filter((a) => {
      // Search matching
      const query = searchQuery.toLowerCase().trim();
      if (query) {
        const matchesName = a.name.toLowerCase().includes(query);
        const matchesAlternate = a.alternateName?.toLowerCase().includes(query) ?? false;
        const matchesNationality = a.nationality.toLowerCase().includes(query);
        const matchesAgency = a.agency.toLowerCase().includes(query);
        const matchesRole = a.role.toLowerCase().includes(query);
        const matchesSummary = a.careerSummary.toLowerCase().includes(query);
        const matchesMissions = a.missions.some((m) => m.name.toLowerCase().includes(query));

        if (
          !matchesName &&
          !matchesAlternate &&
          !matchesNationality &&
          !matchesAgency &&
          !matchesRole &&
          !matchesSummary &&
          !matchesMissions
        ) {
          return false;
        }
      }

      // Agency matching
      if (selectedAgency !== "all" && a.agencyCategory !== selectedAgency) {
        return false;
      }

      // Status matching
      if (selectedStatus !== "all" && a.status !== selectedStatus) {
        return false;
      }

      return true;
    });
  }, [initialAstronauts, searchQuery, selectedAgency, selectedStatus]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedAgency("all");
    setSelectedStatus("all");
  };

  return (
    <div className="space-y-8">
      {/* Dynamic Cosmic Hero */}
      <AstronautHero
        totalCount={initialAstronauts.length}
        activeCount={activeCount}
        evaPioneersCount={evaPioneersCount}
      />

      {/* Search and Filters Hub */}
      <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/40 p-4 sm:p-6 backdrop-blur-md">
        <AstronautSearch searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <AstronautFilters
          selectedAgency={selectedAgency}
          onSelectAgency={setSelectedAgency}
          selectedStatus={selectedStatus}
          onSelectStatus={setSelectedStatus}
          agencyOptions={agencyOptions}
          statusOptions={statusOptions}
        />
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs font-mono text-slate-400">
        <div>
          Showing <span className="font-bold text-cyan-300">{filteredAstronauts.length}</span> of{" "}
          <span className="font-bold text-slate-200">{initialAstronauts.length}</span> documented voyagers
        </div>
        {(searchQuery || selectedAgency !== "all" || selectedStatus !== "all") && (
          <button
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <RefreshCw className="h-3 w-3" />
            <span>Reset filters</span>
          </button>
        )}
      </div>

      {/* Content or Empty State */}
      {filteredAstronauts.length > 0 ? (
        <AstronautGrid astronauts={filteredAstronauts} />
      ) : (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-12 text-center backdrop-blur-md">
          <UserX className="mx-auto h-12 w-12 text-slate-500 mb-3" />
          <h3 className="text-lg font-bold text-slate-200">No Astronaut Profiles Found</h3>
          <p className="mt-2 text-sm text-slate-400 max-w-md mx-auto">
            No space explorers match your current search queries or agency filters. Try clearing
            your search term or adjusting filter options.
          </p>
          <button
            onClick={resetFilters}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-cyan-500/20 px-4 py-2 text-xs font-semibold text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 transition-all"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Reset All Filters</span>
          </button>
        </div>
      )}
    </div>
  );
}

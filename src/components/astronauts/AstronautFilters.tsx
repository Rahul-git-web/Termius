interface FilterCountItem {
  key: string;
  label: string;
  count: number;
}

interface AstronautFiltersProps {
  selectedAgency: string;
  onSelectAgency: (agency: string) => void;
  selectedStatus: string;
  onSelectStatus: (status: string) => void;
  agencyOptions: FilterCountItem[];
  statusOptions: FilterCountItem[];
}

export function AstronautFilters({
  selectedAgency,
  onSelectAgency,
  selectedStatus,
  onSelectStatus,
  agencyOptions,
  statusOptions,
}: AstronautFiltersProps) {
  return (
    <div className="flex flex-col gap-4">
      {/* Agency Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-mono uppercase tracking-wider text-slate-400 mr-1">Agency:</span>
        {agencyOptions.map((opt) => {
          const isActive = selectedAgency === opt.key;
          return (
            <button
              key={opt.key}
              onClick={() => onSelectAgency(opt.key)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                isActive
                  ? "bg-cyan-500 text-slate-950 font-semibold shadow-md shadow-cyan-500/20"
                  : "bg-slate-800/60 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/50"
              }`}
            >
              <span>{opt.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.2 text-[10px] font-mono ${
                  isActive ? "bg-slate-950/20 text-slate-950" : "bg-slate-700/50 text-slate-400"
                }`}
              >
                {opt.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Status Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-mono uppercase tracking-wider text-slate-400 mr-1">Status:</span>
        {statusOptions.map((opt) => {
          const isActive = selectedStatus === opt.key;
          return (
            <button
              key={opt.key}
              onClick={() => onSelectStatus(opt.key)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                isActive
                  ? "bg-purple-500 text-white font-semibold shadow-md shadow-purple-500/20"
                  : "bg-slate-800/60 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/50"
              }`}
            >
              <span>{opt.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.2 text-[10px] font-mono ${
                  isActive ? "bg-white/20 text-white" : "bg-slate-700/50 text-slate-400"
                }`}
              >
                {opt.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

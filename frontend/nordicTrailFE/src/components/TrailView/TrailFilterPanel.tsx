// components/TrailFilterPanel.tsx

import { difficultyValues, type DifficultyLevel, type TrailFilters } from "../../types";



interface TrailFilterPanelProps {
  filters: TrailFilters;
  onFiltersChange: (filters: TrailFilters) => void;
}

const TrailFilterPanel = ({
  filters,
  onFiltersChange,
}: TrailFilterPanelProps) => {
  const handleMinDistance = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value === "" ? undefined : Number(e.target.value);
    onFiltersChange({ ...filters, minDistance: value });
  };

  const handleMaxDistance = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value === "" ? undefined : Number(e.target.value);
    onFiltersChange({ ...filters, maxDistance: value });
  };

  const handleLevel = (level: DifficultyLevel | undefined) => {
    onFiltersChange({ ...filters, level });
  };

  return (
    <div className="flex flex-wrap gap-4 items-end mb-6">
      <div className="flex flex-col gap-1">
        <label className="text-slate-400 text-xs">Min km</label>
        <input
          type="number"
          min={0}
          value={filters.minDistance ?? ""}
          onChange={handleMinDistance}
          placeholder="0"
          className="w-24 px-3 py-2 bg-slate-800 text-white rounded-xl border border-slate-700 focus:outline-none focus:border-emerald-500"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-slate-400 text-xs">Max km</label>
        <input
          type="number"
          min={0}
          value={filters.maxDistance ?? ""}
          onChange={handleMaxDistance}
          placeholder="∞"
          className="w-24 px-3 py-2 bg-slate-800 text-white rounded-xl border border-slate-700 focus:outline-none focus:border-emerald-500"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-slate-400 text-xs">Niveau</label>
        <div className="flex gap-2">
          <button
            onClick={() => handleLevel(undefined)}
            className={`px-3 py-2 rounded-xl text-sm font-medium transition-all ${
              !filters.level
                ? "bg-emerald-600 text-white"
                : "bg-slate-800 text-slate-400 hover:bg-slate-700"
            }`}
          >
            Alle
          </button>
          {difficultyValues.map((level) => (
            <button
              key={level}
              onClick={() => handleLevel(level)}
              className={`px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                filters.level === level
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-800 text-slate-400 hover:bg-slate-700"
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrailFilterPanel;

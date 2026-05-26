import { difficultyValues, type DifficultyLevel } from "../../types";

interface TrailFilterSidebarProps {
  searchInput: string;
  minDistance: number | undefined;
  maxDistance: number | undefined;
  activeLevel: DifficultyLevel | undefined;
  onSearchInputChange: (value: string) => void;
  onSearchSubmit: (e: React.SyntheticEvent) => void;
  onClearSearch: () => void;
  onMinDistanceChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onMaxDistanceChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onToggleLevel: (level: DifficultyLevel) => void;
}

const TrailFilterSidebar = ({
  searchInput,
  minDistance,
  maxDistance,
  activeLevel,
  onSearchInputChange,
  onSearchSubmit,
  onClearSearch,
  onMinDistanceChange,
  onMaxDistanceChange,
  onToggleLevel,
}: TrailFilterSidebarProps) => {

  // elements: search input, distance range inputs, difficulty level buttons
  return (
    <div className="w-full lg:w-1/4 lg:sticky lg:top-32 flex flex-col gap-6 bg-neutral-900/60 backdrop-blur-md p-6 rounded-3xl border border-neutral-800 shadow-xl shrink-0">
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Explore
        </h1>
      </div>

      <form onSubmit={onSearchSubmit} className="flex flex-col gap-3 w-full">
        <div className="relative w-full">
          <input
            type="text"
            placeholder="Search trails..."
            value={searchInput}
            onChange={(e) => onSearchInputChange(e.target.value)}
            className="w-full pl-4 pr-10 py-3 bg-neutral-950/50 border border-neutral-700 text-white rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all shadow-inner placeholder-neutral-500"
          />
          {searchInput && (
            <button
              type="button"
              onClick={onClearSearch}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white font-bold transition-colors"
            >
              ✕
            </button>
          )}
        </div>
        <button
          type="submit"
          className="w-full px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-all shadow-lg"
        >
          Search
        </button>
      </form>

      <hr className="border-neutral-700" />

      <div className="flex flex-col gap-3">
        <p className="text-white font-semibold text-sm tracking-wide uppercase">
          Distance (km)
        </p>
        <div className="flex gap-3 items-center">
          <div className="flex flex-col gap-1 flex-1">
            <label className="text-neutral-400 text-xs">Min</label>
            <input
              type="number"
              min={0}
              value={minDistance ?? ""}
              onChange={onMinDistanceChange}
              placeholder="0"
              className="w-full px-3 py-2 bg-neutral-950/50 border border-neutral-700 text-white rounded-xl focus:outline-none focus:border-emerald-500 transition-all"
            />
          </div>
          <span className="text-neutral-500 mt-5">—</span>
          <div className="flex flex-col gap-1 flex-1">
            <label className="text-neutral-400 text-xs">Max</label>
            <input
              type="number"
              min={0}
              value={maxDistance ?? ""}
              onChange={onMaxDistanceChange}
              placeholder="∞"
              className="w-full px-3 py-2 bg-neutral-950/50 border border-neutral-700 text-white rounded-xl focus:outline-none focus:border-emerald-500 transition-all"
            />
          </div>
        </div>
      </div>

      <hr className="border-neutral-700" />

      <div className="flex flex-col gap-3">
        <p className="text-white font-semibold text-sm tracking-wide uppercase">
          Difficulty
        </p>
        <div className="flex flex-col gap-2">
          {difficultyValues.map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => onToggleLevel(level)}
              className={`w-full px-4 py-2.5 rounded-xl text-sm font-medium text-left transition-all border ${
                activeLevel === level
                  ? "bg-emerald-600 border-emerald-500 text-white"
                  : "bg-neutral-950/50 border-neutral-700 text-neutral-400 hover:border-emerald-700 hover:text-white"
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

export default TrailFilterSidebar;

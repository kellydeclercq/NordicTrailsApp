import { GiPathDistance, GiLevelEndFlag } from "react-icons/gi";
import { IoMdTime } from "react-icons/io";
import { AiOutlineDownload } from "react-icons/ai";
import StatCard from "./StatCard";
import { useDownloadGpx } from "../../hooks/useDownloadGpx";


interface TrailStatsProps {
  distance: number;
  difficulty: string;
  estimatedHours: number;
  estimatedMinutes: number;
  gpxBlobName?: string | null;
}


const TrailStats = ({
  distance,
  difficulty,
  estimatedHours,
  estimatedMinutes,
  gpxBlobName,
}: TrailStatsProps) => {
const { downloadGpx, isDownloading, downloadError } = useDownloadGpx();
 
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <StatCard
        icon={<GiPathDistance />}
        label="Distance"
        value={`${distance} km`}
      />
      <StatCard
        icon={<GiLevelEndFlag />}
        label="Difficulty"
        value={difficulty}
      />
      <StatCard
        icon={<IoMdTime />}
        label="Est. Time"
        value={`${estimatedHours}h ${estimatedMinutes}m`}
      />

      {gpxBlobName ? (
        <button
          onClick={() => downloadGpx(gpxBlobName)}
          disabled={isDownloading}
          className={`flex flex-col items-center justify-center gap-2 bg-[#a0f0a0] hover:bg-green-300 text-[#052e16] font-bold rounded-2xl p-4 transition-all shadow-lg active:scale-95 text-center h-full w-full ${
            isDownloading ? "opacity-60 cursor-not-allowed" : ""
          }`}
        >
          <AiOutlineDownload className="text-3xl" />
          <span className="text-sm">
            {isDownloading ? "Downloading..." : "Download GPX"}
          </span>
        </button>
      ) : (
        <div className="bg-[#111827] border border-slate-800 rounded-2xl p-4 flex flex-col items-center justify-center text-slate-600 h-full w-full">
          <span className="text-xs font-bold uppercase text-center">
            No GPX Available
          </span>
        </div>
      )}

      {downloadError && (
        <div className="bg-red-900/40 border border-red-500 text-red-200 px-4 py-3 rounded-xl text-sm font-medium animate-pulse">
          {downloadError}
        </div>
      )}
    </div>
  );
};

export default TrailStats;

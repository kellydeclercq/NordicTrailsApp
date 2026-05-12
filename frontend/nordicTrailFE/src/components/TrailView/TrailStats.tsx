import { useState } from "react";
import { GiPathDistance, GiLevelEndFlag } from "react-icons/gi";
import { IoMdTime } from "react-icons/io";
import { AiOutlineDownload } from "react-icons/ai";
import StatCard from "./StatCard";
import { useAuth } from "react-oidc-context";
import { trailAxios } from "../../api/trailApi";
import { AxiosError } from "axios";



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
  const { user } = useAuth();
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const handleDownload = async () => {
    if (!gpxBlobName) return;

    try {
      setIsDownloading(true);
      setDownloadError(null); //reset
      
      const response = await trailAxios.get(`/export/gpx/${gpxBlobName}`, {
        responseType: "blob" , 
        headers: {
          Authorization: `Bearer ${user?.access_token}`, //TODO dit eventueel later algemeen injecteren (checken bij docent)
        },
      });

      
      const blob = new Blob([response.data]);
      const url = window.URL.createObjectURL(blob); //tijdelijke URL maken voor het blob object

      //a element aanmaken 
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", gpxBlobName); //forceert download
      document.body.appendChild(link);
      link.click();

      //clean up (againnnn)
      link.parentNode?.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) 
    {
        if (error instanceof AxiosError) {
        let backendMessage = "An unexpected error occurred.";

        // blob terug, dus pakt axios de error in als blob! 
        // omzetten naar tekst.
        if (error.response?.data instanceof Blob) {
          backendMessage = await error.response.data.text();
        } else if (typeof error.response?.data === "string") {
          backendMessage = error.response.data;
        }

        // per statuscode
        if (error.response?.status === 402) {        
          setDownloadError("Payment required! Upgrade your account to download GPX files.");
        } else if (error.response?.status === 401) {
          setDownloadError("Your session expired. Please log in again.");
        } else if (error.response?.status === 404) {
          setDownloadError("File not found on the server.");
        } else {
          setDownloadError(backendMessage);
        }
      } else {
        setDownloadError("Something went wrong while downloading.");
      }
    } finally {
      setIsDownloading(false);
    }
  };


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
          onClick={handleDownload}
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

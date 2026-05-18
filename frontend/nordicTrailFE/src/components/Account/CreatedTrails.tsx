import { useNavigate } from "react-router-dom";
import { FaRoute } from "react-icons/fa";
import { useGetCreatedTrails } from "../../hooks/useCreated";
import TrailSmallDetails from "../TrailView/TrailSmallDetails";
import SkeletonCard from "../SkeletonCard";

const CreatedTrails = () => {
  const navigate = useNavigate();
  const { data: crTrails, isLoading } = useGetCreatedTrails();

  return (
    <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-6 shadow-xl">
      <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-2">
        <FaRoute className="text-2xl text-[#a0f0a0]" />
        <h2 className="text-2xl font-bold text-white">My Created Trails</h2>
      </div>

      {isLoading &&
        Array.from({ length: 3 }).map((_, i) => (
          <SkeletonCard key={`tr-${i}`} />
        ))}

      {!crTrails || crTrails.length === 0 ? (
        <div className="bg-[#111827]/80 border border-slate-700/50 border-dashed rounded-xl p-8 text-center flex flex-col items-center justify-center">
          <p className="text-slate-400 mb-4">
            You haven't created any trails yet.
          </p>
          <button
            onClick={() => navigate("/upload")}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-2 px-6 rounded-full transition-colors"
          >
            Create your first trail
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 max-h-120 overflow-y-auto pr-2 custom-scrollbar [&::-webkit-scrollbar]:w-2.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-emerald-900 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-emerald-700">
          {crTrails.map((tr) => (
            <TrailSmallDetails key={tr.trailId} {...tr} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CreatedTrails;

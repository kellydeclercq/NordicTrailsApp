
import { Link } from "react-router-dom";
import { FaCampground } from "react-icons/fa";
import { useGetCreatedCampingspots } from "../../hooks/useCreated";
import CampingCard from "../TrailView/CampingCard";
import SkeletonCard from "../SkeletonCard";

const CreatedCampspots = () => {
  const { data: crCampingSpots, isLoading } = useGetCreatedCampingspots(); //hook that fetches the created campingspots of the user

  return (
    <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-6 shadow-xl">
      <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-2">
        <FaCampground className="text-2xl text-amber-400" />
        <h2 className="text-2xl font-bold text-white">My Created Campspots</h2>
      </div>

      {isLoading &&
        Array.from({ length: 3 }).map((_, i) => (
          <SkeletonCard key={`cp-${i}`} />
        ))}

      {!crCampingSpots || crCampingSpots.length === 0 ? (
        <div className="bg-[#111827]/80 border border-slate-700/50 border-dashed rounded-xl p-8 text-center flex flex-col items-center justify-center">
          <p className="text-slate-400 mb-4">
            You haven't created any camping spots yet.
          </p>
          <Link
            to={"/trails"}
            className="bg-amber-600 hover:bg-amber-500 text-white font-medium py-2 px-6 rounded-full transition-colors"
          >
            Explore trails to add one
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 max-h-120 overflow-y-auto pr-2 custom-scrollbar [&::-webkit-scrollbar]:w-2.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-emerald-900 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-emerald-700">
          {crCampingSpots.map((cp) => (
            <Link
            to= {`/campings/${cp.campingSpotId}`}
            key={cp.campingSpotId}
            className="block" > 
              <CampingCard             
              camping={cp}            
              />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default CreatedCampspots;

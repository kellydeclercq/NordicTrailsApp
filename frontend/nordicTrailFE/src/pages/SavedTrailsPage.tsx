import { useSavedTrails } from "../hooks/UseSavedTrails"; // Let op de hoofdletter/kleine letter in jouw pad
import SkeletonCard from "../components/SkeletonCard";
import TrailSmallDetails from "../components/TrailView/TrailSmallDetails";
import background from "../assets/savedTrails.jpg";

//toggle meot ik niet doorgeven hier want het zit al in de TrailSmallDetails
const SavedTrailsPage = () => {
 
  const { savedTrails, isLoading } = useSavedTrails();


  return (
    <div
      className="w-full min-h-screen px-4 pb-4 pt-28 md:px-8 md:pb-8 md:pt-36 flex justify-center bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="w-full max-w-7xl bg-[#030114]/90 rounded-[2.5rem] shadow-2xl border border-slate-800 p-6 md:p-10 h-fit">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Your Saved Trails
            </h2>
            <p className="text-slate-400 mt-2 text-sm">
              Your personal collection of favorite adventures.
            </p>
          </div>
        </div>

        <div className="overflow-y-auto pr-4 -mr-4 [&::-webkit-scrollbar]:w-2.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-emerald-900 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-emerald-700 max-h-[75vh]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-4">
            {isLoading &&
              Array.from({ length: 4 }).map((_, index) => (
                <SkeletonCard key={`skeleton-${index}`} />
              ))}

            {!isLoading && savedTrails.length === 0 && (
              <div className="col-span-full p-12 text-center border border-slate-800 border-dashed rounded-2xl flex flex-col items-center justify-center gap-3">
                <span className="text-4xl">🏕️</span>
                <p className="text-slate-400 text-lg font-medium">
                  No saved trails yet!
                </p>
                <p className="text-slate-500 text-sm">
                  Click the + icon on a trail to save it here.
                </p>
              </div>
            )}

            {!isLoading &&
              savedTrails.length > 0 &&
              savedTrails.map((trail) => (
                <TrailSmallDetails key={trail.trailId} {...trail} />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SavedTrailsPage;

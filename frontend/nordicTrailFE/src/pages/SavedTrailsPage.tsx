import SkeletonCard from "../components/SkeletonCard";
import TrailSmallDetails from "../components/TrailView/TrailSmallDetails";
import background from "../assets/savedTrails.jpg";
import { useSavedTrails } from "../hooks/UseSavedTrails";

const SavedTrailsPage = () => {
  // Haal nu ook de UI status en functies uit je hook!
  const {
    savedTrails,
    isLoading,
    isEditMode,
    selectedTrailIds,
    feedbackMessage,
    setEditMode,
    toggleSelectTrail,
    deleteSelectedTrails,
  } = useSavedTrails();

  return (
    <div
      className="w-full min-h-screen px-4 pb-4 pt-28 md:px-8 md:pb-8 md:pt-36 flex justify-center bg-cover bg-center bg-no-repeat bg-fixed relative"
      style={{ backgroundImage: `url(${background})` }}
    >
      {/* UI feedback if there's feedback */}
      {feedbackMessage && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-emerald-600 text-white px-6 py-3 rounded-full shadow-2xl font-bold animate-fade-in-down">
          {feedbackMessage}
        </div>
      )}

      <div className="w-full max-w-7xl bg-[#030114]/90 rounded-[2.5rem] shadow-2xl border border-slate-800 p-6 md:p-10 h-fit">
        {/* BATCH EDIT  */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Your Saved Trails
            </h2>
            <p className="text-slate-400 mt-2 text-sm">
              Your personal collection of favorite adventures.
            </p>
          </div>

          {/* only show edit button if there are trails */}
          {!isLoading && savedTrails.length > 0 && (
            <div className="flex items-center gap-3">
              {isEditMode ? (
                <>
                  <span className="text-slate-300 text-sm font-medium mr-2">
                    {selectedTrailIds.length} selected
                  </span>
                  <button
                    onClick={deleteSelectedTrails}
                    disabled={selectedTrailIds.length === 0}
                    className="bg-red-600 hover:bg-red-500 disabled:bg-slate-700 disabled:text-slate-500 text-white px-4 py-2 rounded-xl text-sm font-bold transition-all"
                  >
                    Delete Selected
                  </button>
                  <button
                    onClick={() => setEditMode(false)}
                    className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-xl text-sm font-bold transition-all"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setEditMode(true)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-sm font-bold transition-all"
                >
                  Edit List
                </button>
              )}
            </div>
          )}
        </div>

        <div className="overflow-y-auto pr-4 -mr-4 [&::-webkit-scrollbar]:w-2.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-emerald-900 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-emerald-700 max-h-[75vh]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-4">
            {/* Loading */}
            {isLoading &&
              Array.from({ length: 4 }).map((_, index) => (
                <SkeletonCard key={`skeleton-${index}`} />
              ))}

            {/* Empty State */}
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

            {/* Trails */}
            {!isLoading &&
              savedTrails.length > 0 &&
              savedTrails.map((trail) => (
                <div key={trail.trailId} className="relative group">
                  {/* Als we in bewerk modus zijn, leg een klikbare laag over de kaart om te selecteren */}
                  {isEditMode && (
                    <div
                      className={`absolute inset-0 z-10 rounded-2xl border-4 cursor-pointer transition-all ${
                        selectedTrailIds.includes(trail.trailId)
                          ? "border-red-500 bg-red-900/20"
                          : "border-transparent bg-black/40 hover:bg-black/20"
                      }`}
                      onClick={() => toggleSelectTrail(trail.trailId)}
                    />
                  )}
             
                  <div
                    className={
                      isEditMode ? "opacity-60 pointer-events-none" : ""
                    }
                  >
                    <TrailSmallDetails {...trail} />
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SavedTrailsPage;

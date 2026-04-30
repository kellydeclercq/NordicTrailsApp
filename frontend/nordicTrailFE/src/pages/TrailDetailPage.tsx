import { useParams } from "react-router-dom";
import { useState } from "react";
import { BiSolidUpArrow, BiSolidDownArrow } from "react-icons/bi";
import { IoMdAddCircleOutline, IoMdCheckmarkCircle } from "react-icons/io";
import ImageGallery from "react-image-gallery";
import "../../node_modules/react-image-gallery/build/image-gallery.css";

import TrailStats from "../components/TrailView/TrailStats";
import TrailSidebar from "../components/TrailView/TrailSidebar";
import WeatherComponent from "../components/TrailView/WeatherComponent";

import { useAuthorization } from "../hooks/UseAuthorization";
import { useSavedTrails } from "../hooks/UseSavedTrails";
import { useDeleteTrail } from "../hooks/UseDeleteTrail";
import { useTrailDetails } from "../hooks/UseTrailDetails"; 

const TrailDetailPage = () => {
  const { trailId } = useParams();
  const trailIdNum = Number(trailId);
  const [isExpanded, setIsExpanded] = useState(false);

  // Auth & Actie hooks
  const { user } = useAuthorization();
  const { isSaved, toggleSaved } = useSavedTrails();
  const { handleDeleteClick, isDeleting } = useDeleteTrail();

  const saved = isSaved(trailIdNum);

  // 🚀 DATA HOOK: Hier halen we alles in één keer schoon binnen
  const {
    trail,
    coords,
    isLoading,
    isError,
    error,
    headerImageUrl,
    galleryImages,
    estimatedHours,
    estimatedMinutes,
    isLongText,
  } = useTrailDetails(trailId);

  // Vroege returns (Loading en Error staten)
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0f1a] flex items-center justify-center">
        <div className="text-[#a0f0a0] font-bold animate-pulse text-xl">
          Loading adventure...
        </div>
      </div>
    );
  }

  if (isError || !trail) {
    return (
      <div className="min-h-screen bg-[#0a0f1a] flex items-center justify-center p-8">
        <div className="bg-red-950/30 border border-red-900 rounded-2xl p-8 text-center">
          <p className="text-red-400">
            {error ? `Error: ${error.message}` : "Trail niet gevonden..."}
          </p>
        </div>
      </div>
    );
  }

  // De eigenlijke UI
  return (
    <div className="min-h-screen bg-[#0a0f1a] pb-20 font-sans selection:bg-[#a0f0a0] selection:text-[#052e16]">
      {/* HEADER */}
      <div className="relative w-full h-[50vh] min-h-75">
        <img
          src={headerImageUrl}
          alt={trail.title}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#0a0f1a] via-[#0a0f1a]/60 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-4 md:p-8 max-w-7xl mx-auto flex items-end">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight drop-shadow-lg">
            {trail.title}
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LINKER KOLOM */}
        <div className="lg:col-span-2 space-y-8">
          <TrailStats
            distance={trail.distanceInKm}
            difficulty={trail.difficulty}
            estimatedHours={estimatedHours}
            estimatedMinutes={estimatedMinutes}
            gpxBlobName={trail.gpxBlobName}
          />

          {coords ? (
            <WeatherComponent latitude={coords.lat} longitude={coords.lon} />
          ) : (
            <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 flex justify-center h-48 items-center">
              <span className="text-slate-500 animate-pulse text-sm">
                Locating weather data...
              </span>
            </div>
          )}

          {galleryImages.length > 0 && (
            <div className="rounded-2xl overflow-hidden border border-slate-800 shadow-xl bg-black/15 [&_.image-gallery-image]:h-112.5 [&_.image-gallery-image]:w-full [&_.image-gallery-image]:object-cover">
              <ImageGallery
                items={galleryImages}
                showPlayButton={false}
                showFullscreenButton={true}
                showThumbnails={true}
                thumbnailPosition="bottom"
              />
            </div>
          )}

          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Summary</h2>
            <div>
              <p
                className={`text-slate-300 leading-relaxed transition-all duration-300 ${isExpanded ? "" : "line-clamp-5"}`}
              >
                {trail.shortDescription}
              </p>
              {isLongText && (
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="mt-2 text-emerald-400 hover:text-emerald-300 font-medium text-sm transition-colors focus:outline-none flex items-center gap-1"
                >
                  {isExpanded ? <BiSolidUpArrow /> : <BiSolidDownArrow />}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* RECHTER KOLOM */}
        <div className="lg:col-span-1 space-y-8">
          <TrailSidebar
            campingSpots={trail.campingSpots}
            reviews={trail.reviews}
            trailId={trail.trailId}
          />
        </div>

        {/* ACTIE KNOPPEN */}
        <div className="lg:col-span-3 flex flex-col sm:flex-row gap-4 justify-center mt-8">
          {(user?.id == trail.createdByUserId || user?.isAdmin == true) && (
            <button
              className={`bg-red-600 font-medium transition-colors duration-300 py-3 px-8 rounded-full text-center text-white shadow-lg hover:shadow-red-700/30 active:scale-95 flex-1 max-w-sm ${
                isDeleting ? "opacity-50 cursor-not-allowed" : ""
              }`}
              onClick={() => handleDeleteClick(trail.trailId)}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete trail"}
            </button>
          )}

          <button
            className="bg-green-600 font-medium transition-colors duration-300 py-3 px-8 rounded-full text-center text-white shadow-lg hover:shadow-green-700/30 active:scale-95 flex-1 max-w-sm"
            onClick={() => toggleSaved(trail)}
          >
            {saved ? (
              <div className="flex items-center justify-center gap-2">
                <IoMdCheckmarkCircle className="text-[#a0f0a0] text-lg drop-shadow-md scale-110 transition-transform" />
                <span>Saved!</span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <IoMdAddCircleOutline className="text-white hover:text-[#a0f0a0] text-lg transition-colors" />
                <span>Save trail!</span>
              </div>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrailDetailPage;

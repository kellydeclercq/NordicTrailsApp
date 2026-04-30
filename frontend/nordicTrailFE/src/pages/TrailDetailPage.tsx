import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { trailAxios } from "../api/trailApi";
import type { Trail } from "../types";
import { getTrailCoordinates } from "../utils/gpxHelper";
import placeHolderbg from "../assets/placeholderBg.jpg";
import TrailStats from "../components/TrailView/TrailStats";
import TrailSidebar from "../components/TrailView/TrailSidebar";

import WeatherComponent from "../components/TrailView/WeatherComponent";
import { useState } from "react";

import { BiSolidUpArrow, BiSolidDownArrow } from "react-icons/bi";
import ImageGallery from "react-image-gallery";
import "../../node_modules/react-image-gallery/build/image-gallery.css";
import { useAuthorization } from "../hooks/UseAuthorization";
import { useSavedTrails } from "../hooks/UseSavedTrails";
import { IoMdAddCircleOutline, IoMdCheckmarkCircle } from "react-icons/io";

const TrailDetailPage = () => {
  const {user} = useAuthorization();
 
  const [isExpanded, setIsExpanded] = useState(false);
  const { trailId } = useParams();
  const trailIdNum = Number(trailId); 

   const { isSaved, toggleSaved } = useSavedTrails();
   const saved = isSaved(trailIdNum);
  

  const { data, isError, error, isLoading } = useQuery({
    queryKey: ["trails", trailId],
    queryFn: () => trailAxios.get<Trail>(`/trails/${trailId}`),
  });
  const trail = data?.data;

  const { data: coords } = useQuery({
    queryKey: ["gpx-coords", trail?.gpxBlobName],
    queryFn: () => getTrailCoordinates(trail!.gpxBlobName!),
    enabled: !!trail?.gpxBlobName,
  });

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


  const headerImageUrl =
    trail.picturesBlobNames?.length > 0
      ? `http://localhost:5175/trails/photos/${trail.picturesBlobNames[0]}`
      : placeHolderbg;

      //mappen zodat de image gallery dit accepteert
      const galleryImages =
        trail.picturesBlobNames?.map((blobName) => {
          const photoUrl = `http://localhost:5175/trails/photos/${blobName}`;
          return {
            original: photoUrl,
            thumbnail: photoUrl, 
            originalAlt: trail.title,
            thumbnailAlt: `${trail.title} thumbnail`,
          };
        }) || [];

  const estimatedHours = Math.floor(trail.distanceInKm / 3);
  const estimatedMinutes = Math.round(
    (trail.distanceInKm / 3 - estimatedHours) * 60);
  const isLongText =
    trail.shortDescription && trail.shortDescription.length > 300;

  return (
    <div className="min-h-screen bg-[#0a0f1a] pb-20 font-sans selection:bg-[#a0f0a0] selection:text-[#052e16]">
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

          {/*image gallery*/}
          {galleryImages.length > 0 && (
            <div
              className="rounded-2xl overflow-hidden border border-slate-800 shadow-xl bg-black/15
              [&_.image-gallery-image]:h-112.5
              [&_.image-gallery-image]:w-full 
              [&_.image-gallery-image]:object-cover
            "
            >
              <ImageGallery
                items={galleryImages}
                showPlayButton={false} // slideshow play-knop uit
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
                  {isExpanded ? (
                    <>
                      <BiSolidUpArrow></BiSolidUpArrow>
                    </>
                  ) : (
                    <>
                      <BiSolidDownArrow></BiSolidDownArrow>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLLOM */}
        <div className="lg:col-span-1 space-y-8">
          <TrailSidebar
            campingSpots={trail.campingSpots}
            reviews={trail.reviews}
            trailId={trail.trailId}
          />
        </div>
        {/* Delete button only visible for the user who created the trail or admin */}
        {(user?.id == trail.createdByUserId || user?.isAdmin == true) && (
          <button
            className="bg-red-600 ml-2 mr-2 font-medium transition-colors duration-300 py-3 rounded-full block mx-auto w-full text-center text-white shadow-lg hover:shadow-red-700/30 active:scale-95"
            onClick={
              () =>
                alert("Trail deleted! (not really, this is just a placeholder)")
              //TODO deleting logic
            }
          >
            Delete trail
          </button>
        )}
        <button
          className="bg-green-600 ml-2 mr-2 font-medium transition-colors duration-300 py-3 rounded-full block mx-auto w-full text-center text-white shadow-lg hover:shadow-green-700/30 active:scale-95"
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
              <span>save trail!</span>
            </div>
          )}
        </button>
      </div>
    </div>
  );
};

export default TrailDetailPage;

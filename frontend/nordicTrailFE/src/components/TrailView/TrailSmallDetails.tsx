import React from "react";
import type { Trail } from "../../types";
import { Link } from "react-router";
import { IoMdAddCircleOutline, IoMdCheckmarkCircle } from "react-icons/io";
import { useSavedTrails } from "../../hooks/UseSavedTrails";

const url = import.meta.env.VITE_BLOB_IMAGES_URL;


const TrailSmallDetails = (trail: Trail) => {
  const { isSaved, toggleSaved } = useSavedTrails();
  const saved = isSaved(trail.trailId);

  const imageUrl =
    trail.picturesBlobNames?.length > 0
      ? `${url}/${trail.picturesBlobNames[0]}`
      : "https://placehold.net/400x400.png"; 
  const description = trail.shortDescription;
  const difficulty = trail.difficulty;

  // deze functie zorgt ervoor dat wanneer je op de save button klikt, het event niet verder gaat (dus niet de Link triggeren) 
  // en togglet de saved status van het trail
  const handleSaveClick = (e: React.MouseEvent) => {
    e.preventDefault(); //stopt de browser
    e.stopPropagation(); //stopt event bubbling, niet per se nodig door Link maar better safe than sorry
    toggleSaved(trail);
  };

  return (
    <Link
      to={`/trails/${trail.trailId}`}
      className="relative h-85 rounded-2xl overflow-hidden flex flex-col justify-end group shadow-lg cursor-pointer"
    >
      <img
        src={imageUrl}
        alt={trail.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-linear-to-t from-gray-950 via-gray-900/60 to-transparent"></div>

      <button
        onClick={handleSaveClick}
        className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/20 backdrop-blur-sm hover:bg-black/40 transition-all duration-300"
        aria-label="Toggle Save"
      >
        {saved ? (
          <IoMdCheckmarkCircle className="text-[#a0f0a0] text-lg drop-shadow-md scale-110 transition-transform" />
        ) : (
          <IoMdAddCircleOutline className="text-white hover:text-[#a0f0a0] text-lg transition-colors" />
        )}
      </button>

      <div className="relative z-10 p-6 flex flex-col gap-2">
        <div className="flex items-center gap-2 mb-1">
          <span className="bg-[#b4f4b4] text-[#123a12] text-[10px] font-bold px-2.5 py-1 rounded tracking-wider uppercase">
            {difficulty}
          </span>
          <span className="bg-black/50 text-gray-200 text-[10px] font-bold px-2.5 py-1 rounded tracking-wider uppercase backdrop-blur-sm">
            {trail.distanceInKm} km
          </span>
        </div>

        <h3 className="text-white text-3xl font-bold tracking-tight">
          {trail.title}
        </h3>

        <p className="text-gray-300 text-sm leading-snug pr-4 line-clamp-2">
          {description}
        </p>

        <div className="text-[#a0f0a0] font-bold text-sm mt-3 flex items-center gap-1.5 transition-colors group-hover:text-green-300">
          View Trail Specs
          <span className="text-lg leading-none" aria-hidden="true">
            &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
};

export default TrailSmallDetails;

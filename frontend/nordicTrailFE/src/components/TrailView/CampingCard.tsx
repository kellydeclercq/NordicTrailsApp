import React from "react";
import { NavLink } from "react-router";
import type { CampingSpot } from "../../types";

interface CampingCardProps {
  camping: CampingSpot;
}

const url = import.meta.env.VITE_TRAIL_API_URL

const CampingCard = ({ camping }: CampingCardProps) => {
  const imageUrl =
    camping.photoIds?.length > 0
      ? `${url}/trails/photos/${camping.photoIds[0]}`
      : "https://via.placeholder.com/150/111827/a0f0a0?text=No+Image";

  return (
    <NavLink className="flex gap-4 items-center bg-[#111827] border border-slate-800 p-3 rounded-2xl hover:border-slate-600 transition-colors cursor-pointer"
    to={`../campings/${camping.campingSpotId}`}>
      <img
        src={imageUrl}
        alt={camping.name}
        className="w-16 h-16 rounded-xl object-cover"
      />
      <div className="flex-1">
        <h4 className="text-white font-bold text-sm leading-tight">
          {camping.name}
        </h4>
        <p className="text-slate-400 text-xs mt-1 truncate">
          {camping.addressStreet} {camping.addressHouseNumber}
        </p>
        <div className="flex items-center gap-1 mt-1 text-amber-400 text-xs font-bold">
          ★ 4.8{" "}
          <span className="text-slate-500 font-normal ml-1">
            ({camping.campingType})
          </span>
        </div>
      </div>
    </NavLink>
  );
};

export default CampingCard;

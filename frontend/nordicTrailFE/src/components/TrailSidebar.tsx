import React from "react";
import { NavLink } from "react-router";
import { IoIosAddCircle } from "react-icons/io";
import CampingCard from "./CampingCard";
import type { CampingSpot } from "../types";
import { GiCampingTent } from "react-icons/gi";
import { IoLocationOutline } from "react-icons/io5";

interface TrailSidebarProps {
  campingSpots?: CampingSpot[];
}

const TrailSidebar = ({ campingSpots }: TrailSidebarProps) => {
  return (
    <div className="space-y-8">
  
      <div>
        <h3 className="text-white font-bold mb-4 flex items-center gap-2">
          <span className="text-[#a0f0a0]"><IoLocationOutline></IoLocationOutline></span> Trail Location
        </h3>
        <div className="bg-slate-200 rounded-2xl h-48 w-full flex items-center justify-center overflow-hidden relative">
          <img
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop"
            alt="Map View"
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          />
        </div>
      </div>

   
      <div>
        <h3 className="text-white font-bold mb-4 flex items-center gap-2">
          <span className="text-[#a0f0a0]"><GiCampingTent></GiCampingTent></span> Nearby Camping
        </h3>

        {campingSpots && campingSpots.length > 0 ? (
          <div className="space-y-3">
            {campingSpots.map((camping) => (
              <CampingCard key={camping.campingSpotId} camping={camping} />
            ))}
          </div>
        ) : (
          <div className="p-4 border border-slate-800 border-dashed rounded-xl text-center">
            <p className="text-slate-500 text-sm">
              Geen campings gevonden op deze route.
            </p>
          </div>
        )}

        <NavLink
          className="w-full mt-4 py-3 rounded-full border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors text-sm font-bold flex items-center justify-center gap-2"
          to={`campingspots/create`}
        >
          <IoIosAddCircle className="text-2xl" />
          New campingSpot
        </NavLink>
      </div>
    </div>
  );
};

export default TrailSidebar;

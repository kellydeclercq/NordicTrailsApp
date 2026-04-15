import React from "react";
import mapsTemp from "../assets/mapsTemp.png";

const ExploreTheGridOverview = () => {
  return (
    <div className="w-full p-4 md:p-8 flex justify-center">
      <div className="relative w-full max-w-7xl bg-[#0a0f1a] rounded-[2.5rem] shadow-2xl border border-slate-800 overflow-hidden min-h-[350px] md:min-h-[450px] flex items-center">
        {/* Achtergrondafbeelding (Topografische map) */}
        <img
          src={mapsTemp}
          alt="Topographic Map Background"
          className="absolute inset-0 w-full h-full object-cover object-right opacity-60"
        />

        {/* Inner Content Wrapper */}
        <div className="relative z-10 p-6 md:p-10 w-full h-full flex flex-col md:flex-row justify-between md:items-end">
          {/* Linker Kaart / Content Box */}
          <div className="bg-[#1c2127] border border-slate-700/50 p-6 md:p-8 rounded-2xl max-w-sm flex flex-col gap-3 shadow-2xl self-start md:self-auto">
            <span className="text-[#98e098] text-[10px] md:text-xs font-bold tracking-widest uppercase mb-1">
              Tactical View
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Explore the Grid
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-2">
              Switch to the interactive satellite view to see live terrain
              conditions.
            </p>
            <button className="mt-2 px-6 py-3 w-full bg-[#98e098] hover:bg-[#86d086] text-[#052e16] font-bold rounded-xl transition-all shadow-lg active:scale-95">
              Open Live Map
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExploreTheGridOverview;

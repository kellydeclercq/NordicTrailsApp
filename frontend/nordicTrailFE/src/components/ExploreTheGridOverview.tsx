import { useState } from "react";
import mapsTemp from "../assets/mapsTemp.png";
import { FaMapMarkedAlt } from "react-icons/fa";

const ExploreTheGridOverview = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <div className="w-full p-4 md:p-8 flex justify-center">
      <div className="relative w-full max-w-7xl bg-[#0a0f1a] rounded-[2.5rem] shadow-2xl border border-slate-800 overflow-hidden min-h-[350px] md:min-h-[450px] flex items-center">
        <img
          src={mapsTemp}
          alt="Topographic Map Background"
          className="absolute inset-0 w-full h-full object-cover object-right opacity-60"
        />

        <div className="relative z-10 p-6 md:p-10 w-full h-full flex flex-col md:flex-row justify-between md:items-end">
          <div className="bg-[#1c2127]/90 border border-slate-700/40 p-6 md:p-8 rounded-2xl max-w-xs flex flex-col gap-3 shadow-2xl self-start md:self-auto">
            <span className="text-emerald-400 text-[10px] md:text-xs font-bold tracking-widest uppercase mb-1">
              Tactical View
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Explore the Grid
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-2">
              Switch to the interactive satellite view to see live terrain
              conditions.
            </p>
            <button
              className="mt-2 px-6 py-3 w-full bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold rounded-xl transition-all shadow-lg active:scale-95"
              onClick={() => setIsPopupOpen(true)}
            >
              Open Live Map
            </button>
          </div>
        </div>
      </div>

   
      {isPopupOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-neutral-950/80 backdrop-blur-sm transition-opacity"
            onClick={() => setIsPopupOpen(false)}
          ></div>

          <div className="relative bg-[#111316] border border-slate-800 rounded-3xl p-8 max-w-sm w-full shadow-2xl flex flex-col items-center text-center animate-in fade-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6">
              <FaMapMarkedAlt className="text-3xl text-emerald-500" />
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">Coming Soon</h3>

            <p className="text-slate-400 mb-8">
              We are working hard on the interactive Live Map feature. 
              Stay tuned for the next update!
            </p>

            <button
              onClick={() => setIsPopupOpen(false)}
              className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-all active:scale-95 shadow-lg"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExploreTheGridOverview;

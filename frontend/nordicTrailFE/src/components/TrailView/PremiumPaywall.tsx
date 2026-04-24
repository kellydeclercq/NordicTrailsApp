
import { CiLock } from "react-icons/ci";

//TODO uitwerken paywall met mollie!
const PremiumPaywall = () => {
  return (
    <div className="relative mt-8 rounded-2xl overflow-hidden border border-slate-800">
      <img
        src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop"
        alt="Map View"
        className="absolute inset-0 w-full h-full object-cover opacity-15"
      /> 

      <div className="relative z-10 p-8 flex flex-col items-center justify-center text-center">
        <div className="w-12 h-12 bg-amber-600/20 text-amber-500 rounded-full flex items-center justify-center mb-4 border border-amber-600/30">
          <CiLock></CiLock>
        </div>
        <h3 className="text-xl font-bold text-white mb-2">
          Unlock Detailed Topo-Map
        </h3>
        <p className="text-slate-400 text-sm max-w-md mb-6">
          Get precise coordinates, seasonal terrain alerts, and high-res
          elevation profiles for this specific route.
        </p>
        <button className="px-6 py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-full transition-colors shadow-lg">
          Unlock Full Guide for €2.99
        </button>
      </div>
    </div>
  );
};

export default PremiumPaywall;

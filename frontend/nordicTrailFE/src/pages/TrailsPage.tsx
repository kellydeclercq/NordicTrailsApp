import React, { useState } from "react";
import TrailOverview from "../components/TrailView/TrailOverview";

const TrailsPage = () => {
  // wat gebruiker momenteel typt
  const [searchInput, setSearchInput] = useState("");
  // zoekopdracht die naar de backend gaat
  const [activeSearch, setActiveSearch] = useState("");

  const handleSearch: React.SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault(); // voorkomt herlading bij enter
    setActiveSearch(searchInput); // Activeer de zoekopdracht
  };

  const clearSearch = () => {
    setSearchInput("");
    setActiveSearch(""); // Dit triggert direct weer de lijst in TrailOverview
  };

  return (
    <div className="w-full flex flex-col items-center">
      <div className="w-full max-w-7xl px-4 md:px-8 pt-8 z-10">
    
        <form
          onSubmit={handleSearch}
          className="flex gap-3 w-full md:w-2/3 lg:w-1/2"
        >
          <div className="relative grow">
            <input
              type="text"
              placeholder="Search for new adventures..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full pl-4 pr-10 py-3 bg-[#131b2f] border border-slate-700 text-white rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all shadow-lg placeholder-slate-500"
            />
            {searchInput && (
              <button
                type="button" 
                onClick={clearSearch}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white font-bold"
              >
                ✕
              </button>
            )}
          </div>

          <button
            type="submit"
            className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-[#0a0f1a] font-bold rounded-xl transition-all shadow-lg"
          >
            Zoek
          </button>
        </form>
      </div>

      <TrailOverview
        pageLenght={20}
        viewHeight={80}
        searchQuery={activeSearch}
      />
    </div>
  );
};

export default TrailsPage;

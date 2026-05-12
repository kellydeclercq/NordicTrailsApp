import React, { useState } from "react";
import TrailOverview from "../components/TrailView/TrailOverview";
import background from "../assets/backgroundBasic.jpg";

const TrailsPage = () => {
  const [searchInput, setSearchInput] = useState("");
  const [activeSearch, setActiveSearch] = useState("");

  const handleSearch: React.SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    setActiveSearch(searchInput);
  };

  const clearSearch = () => {
    setSearchInput("");
    setActiveSearch("");
  };

  return (
    <div
      className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="relative z-10 w-full max-w-400 mx-auto px-4 md:px-6 pt-32 pb-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">
          <div className="w-full lg:w-1/4 lg:sticky lg:top-32 flex flex-col gap-6 bg-neutral-900/60 backdrop-blur-md p-6 rounded-3xl border border-neutral-800 shadow-xl shrink-0">
            <div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">
                Explore
              </h1>
              <p className="text-neutral-400 mt-2 text-sm">
                Find your next adventure. Search by trail name, location, or
                keyword.
              </p>
            </div>

            <form
              onSubmit={handleSearch}
              className="flex flex-col gap-3 w-full"
            >
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search trails..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="w-full pl-4 pr-10 py-3 bg-neutral-950/50 border border-neutral-700 text-white rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all shadow-inner placeholder-neutral-500"
                />
                {searchInput && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white font-bold transition-colors"
                  >
                    ✕
                  </button>
                )}
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-all shadow-lg"
              >
                Zoek
              </button>
            </form>
          </div>

          <div className="w-full lg:w-3/4">
            <TrailOverview
              pageLenght={20}
              viewHeight={80}
              searchQuery={activeSearch}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrailsPage;

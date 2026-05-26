import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import type React from "react";
import TrailOverview from "../components/TrailView/TrailOverview";
import TrailFilterSidebar from "../components/TrailView/TrailFilterSidebar";
import background from "../assets/backgroundBasic.jpg";
import { type DifficultyLevel } from "../types";

const TrailsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams(); //laat je parameters in de URL lezen en aanpassen (beste optie om filter door te geven)

  // Lokale state enkel voor het inputveld — URL wordt pas geüpdatet op submit
  const [searchInput, setSearchInput] = useState(
    searchParams.get("search") ?? "",
  );

  // Filters komen rechtstreeks uit de URL
  const activeSearch = searchParams.get("search") ?? "";

  const minDistance = searchParams.get("minDistance")
    ? Number(searchParams.get("minDistance"))
    : undefined;

  const maxDistance = searchParams.get("maxDistance")
    ? Number(searchParams.get("maxDistance"))
    : undefined;

  const activeLevel =
    (searchParams.get("level") as DifficultyLevel) || undefined;


//setting van de filters

 const handleSearchSubmit = (e: React.SyntheticEvent) => {
   e.preventDefault();
   setSearchParams((prev) => {
     if (searchInput) {
       prev.set("search", searchInput);
     } else {
       prev.delete("search");
     }
     return prev;
   });
 };

  const handleSearchInputChange = (value: string) => {
    setSearchInput(value);
    if (value === "") {
      setSearchParams((prev) => {
        // deletes search, takes prev so that it takes the current search params
        prev.delete("search");
        return prev;
      });
    }
  };

  const handleClearSearch = () => {
    setSearchInput("");
    setSearchParams((prev) => {
      prev.delete("search");
      return prev;
    });
  };

  const handleMinDistance = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchParams((prev) => {
      if (e.target.value) {
        prev.set("minDistance", e.target.value);
      } else {
        prev.delete("minDistance");
      }
      return prev;
    });
  };

  const handleMaxDistance = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchParams((prev) => {
      if (e.target.value) {
        prev.set("maxDistance", e.target.value);
      } else {
        prev.delete("maxDistance");
      }
      return prev;
    });
  };

  const toggleLevel = (level: DifficultyLevel) => {
    setSearchParams((prev) => {
      if (prev.get("level") === level) {
        prev.delete("level");
      } else {
        prev.set("level", level);
      }
      return prev;
    });
  };

  return (
    <div
      className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="relative z-10 w-full max-w-400 mx-auto px-4 md:px-6 pt-32 pb-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">
          <TrailFilterSidebar
            searchInput={searchInput}
            minDistance={minDistance}
            maxDistance={maxDistance}
            activeLevel={activeLevel}
            onSearchInputChange={handleSearchInputChange}
            onSearchSubmit={handleSearchSubmit}
            onClearSearch={handleClearSearch}
            onMinDistanceChange={handleMinDistance}
            onMaxDistanceChange={handleMaxDistance}
            onToggleLevel={toggleLevel}
          />

          <div className="w-full lg:w-3/4">
            <TrailOverview
              pageLenght={20}
              viewHeight={80}
              searchQuery={activeSearch}
              minDistance={minDistance}
              maxDistance={maxDistance}
              level={activeLevel}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrailsPage;

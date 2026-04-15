import React from "react";
import TrailOverview from "../components/TrailOverview";
import ExploreTheGridOverview from "../components/ExploreTheGridOverview";


const MainPage = () => {
  return (
    <div>
      <div>
        <TrailOverview></TrailOverview>
      </div>
      <ExploreTheGridOverview></ExploreTheGridOverview>
    </div>
  );
};

export default MainPage;

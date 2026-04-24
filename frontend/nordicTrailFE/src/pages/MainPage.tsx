import React from "react";
import TrailOverview from "../components/TrailView/TrailOverview";
import ExploreTheGridOverview from "../components/ExploreTheGridOverview";


const MainPage = () => {
  return (
    <div>
      <div>
        <TrailOverview pageLenght={8}  ></TrailOverview>
      </div>
      <ExploreTheGridOverview></ExploreTheGridOverview>
    </div>
  );
};

export default MainPage;

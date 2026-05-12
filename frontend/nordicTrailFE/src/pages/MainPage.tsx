import TrailOverview from "../components/TrailView/TrailOverview";
import ExploreTheGridOverview from "../components/ExploreTheGridOverview";
import background from "../assets/backgroundBasic.jpg";

const MainPage = () => {
  return (

<div
      className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat bg-fixed pt-28"
      style={{ backgroundImage: `url(${background})` }}>

    <div className="pt-28 pb-12 px-4 md:px-6 max-w-400 mx-auto w-full">
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">
        <div className="w-full lg:w-1/4 shrink-0 lg:top-32">
          <ExploreTheGridOverview />
        </div>
        <div className="w-full lg:w-3/4">
          <TrailOverview pageLenght={8} />
        </div>
      </div>
    </div>
    </div>
  );
};

export default MainPage;

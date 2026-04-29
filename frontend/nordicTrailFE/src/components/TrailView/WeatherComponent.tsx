import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { WiDayCloudy } from "react-icons/wi";
import { getWeatherDetails, getDayLabel } from "../../utils/weatherHelpers";
import type { GeoLocationResponse, OpenMeteoResponse, WeatherAndLocationData, WeatherComponentProps } from "../../types/weather";

//TODO: redirect via backend!
//TODO: make sure backen gets correct coordinates, maybe add to trail model? (or calculate in backend on the fly?)
//TODO: backend returns the weather data directly   (maybe add to trail model? or make separate endpoint?)
//TODO: backend returns location name directly (maybe add to trail model? or make separate endpoint?)
//TODO: Than use env variable for backend url
//TODO: no template literal in axios call! 


const WeatherComponent = ({ latitude, longitude }: WeatherComponentProps) => {
  const { data, isLoading, isError } = useQuery<WeatherAndLocationData>({
    queryKey: ["weather-and-location", latitude, longitude],
    queryFn: async () => {
      const [weatherData, geoData] = await Promise.all([
        axios
          .get<OpenMeteoResponse>(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=auto`,
          )
          .then((res) => res.data),
        axios
          .get<GeoLocationResponse>(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`,
          )
          .then((res) => res.data),
      ]);

      const cityName: string =
        geoData.city || geoData.locality || "Unknown Area";

      return {
        weather: weatherData,
        locationName: cityName,
      };
    },
    enabled: !!latitude && !!longitude, //force to correct boolean with !! (null is falsy)
    //enabled makes sure code only gets executed when coordinated are loaded!
  });

  if (isLoading) {
    return (
      <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 flex justify-center h-48 items-center">
        <span className="text-slate-400 animate-pulse text-sm font-medium">
          Loading forecast...
        </span>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="bg-[#111827] border border-red-900/50 rounded-2xl p-6 flex justify-center h-48 items-center">
        <span className="text-red-400 text-sm font-medium">
          Unable to fetch weather data.
        </span>
      </div>
    );
  }

  const daysToDisplay = [0, 1, 2];

  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 shadow-xl">
      <h3 className="text-white font-bold mb-4 flex items-center gap-2">
        <WiDayCloudy className="text-3xl text-[#a0f0a0]" />
        <span>Forecast for {data.locationName}</span>
      </h3>

      <div className="grid grid-cols-3 gap-4">
        {daysToDisplay.map((index) => {
          const date = data.weather.daily.time[index];
          const code = data.weather.daily.weathercode[index];
          const maxTemp = data.weather.daily.temperature_2m_max[index];
          const minTemp = data.weather.daily.temperature_2m_min[index];
          const weatherDetails = getWeatherDetails(code);

          return (
            <div
              key={date}
              className="bg-[#0a0f1a] p-3 rounded-xl flex flex-col items-center justify-center border border-slate-800/50 transition-all hover:border-slate-700"
              title={weatherDetails.label}
            >
              <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1 truncate">
                {getDayLabel(date, index)}
              </div>
              <div
                className="text-5xl my-1 drop-shadow-md flex items-center justify-center"
                role="img"
                aria-label={weatherDetails.label}
              >
                {weatherDetails.icon}
              </div>

              <div className="text-white font-bold text-sm mt-1">
                {Math.round(maxTemp)}°
                <span className="text-slate-500 font-normal ml-1 text-xs">
                  / {Math.round(minTemp)}°
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WeatherComponent;

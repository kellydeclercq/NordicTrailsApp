import React from "react";
import {
  WiDaySunny,
  WiDayCloudy,
  WiFog,
  WiSprinkle,
  WiRain,
  WiSnow,
  WiShowers,
  WiThunderstorm,
  WiCloudy,
} from "react-icons/wi";

// Zet 'export' voor de functie zodat andere bestanden deze kunnen gebruiken
export const getWeatherDetails = (
  code: number,
): { icon: React.ReactNode; label: string } => {
  if (code === 0)
    return {
      icon: <WiDaySunny className="text-amber-400" />,
      label: "Clear sky",
    };
  if (code >= 1 && code <= 3)
    return {
      icon: <WiDayCloudy className="text-amber-200" />,
      label: "Partly cloudy",
    };
  if (code >= 45 && code <= 48)
    return { icon: <WiFog className="text-slate-400" />, label: "Foggy" };
  if (code >= 51 && code <= 55)
    return { icon: <WiSprinkle className="text-sky-300" />, label: "Drizzle" };
  if (code >= 61 && code <= 65)
    return { icon: <WiRain className="text-blue-400" />, label: "Rain" };
  if (code >= 71 && code <= 77)
    return { icon: <WiSnow className="text-white" />, label: "Snow" };
  if (code >= 80 && code <= 82)
    return {
      icon: <WiShowers className="text-blue-300" />,
      label: "Rain showers",
    };
  if (code >= 95)
    return {
      icon: <WiThunderstorm className="text-purple-400" />,
      label: "Thunderstorm",
    };
  return { icon: <WiCloudy className="text-slate-300" />, label: "Cloudy" };
};

export const getDayLabel = (dateString: string, index: number): string => {
  if (index === 0) return "Today";
  if (index === 1) return "Tomorrow";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-BE", { weekday: "short" });
};


export interface DailyData {
  time: string[];
  weathercode: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
}

export interface OpenMeteoResponse {
  daily: DailyData;
}

export interface GeoLocationResponse {
  city?: string;
  locality?: string;
}

export interface WeatherAndLocationData {
  weather: OpenMeteoResponse;
  locationName: string;
}

export interface WeatherComponentProps {
  latitude: number;
  longitude: number;
}

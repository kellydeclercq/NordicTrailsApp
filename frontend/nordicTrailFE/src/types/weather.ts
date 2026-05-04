
export interface Daily {
  time: string[];
  weatherCodes: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
}


export interface GeoLocationResponse {
  city?: string;
  locality?: string;
}

export interface WeatherComponentProps {
  latitude: number;
  longitude: number;
}

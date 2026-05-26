import type { Daily } from "./weather";


export const difficultyValues = ["Easy", "Moderate", "Hard", "Extreme"] as const; //readonly
export type DifficultyLevel = typeof difficultyValues[number];

export const campingTypes = ["Tent", "Camper", "Both"] as const;
export type CampingType = typeof campingTypes[number];

export interface TrailOverviewProps {
  pageLenght: number;
  viewHeight?: number;
  searchQuery?: string;
  minDistance?: number;
  maxDistance?: number;
  level?: DifficultyLevel;
}

export interface TrailFilters {
  searchQuery?: string;
  minDistance?: number;
  maxDistance?: number;
  level?: DifficultyLevel;
}

export interface Trail {
  trailId: number;
  title: string;
  shortDescription: string;
  distanceInKm: number;
  difficulty: DifficultyLevel; 
  estimatedHours : number,
  estimatedMinutes: number,
  
  gpxBlobName: string | null; 
  picturesBlobNames: string[];
  
  createdByUserId: string | null; 
  createdAt: string; 
  
  campingSpots: CampingSpot[]; 

  reviews: ReviewData[];

  weatherStats?: Daily;
   startingPointLocation: string
}

export interface CampingSpot {
  campingSpotId: number;
  name: string;
  description: string;

  addressStreet: string | null;
  addressHouseNumber: string | null;
  addressPostalCode: string | null;
  telephoneNumberCamping: string | null;

  latitude: number;
  longitude: number;

  campingType: CampingType; 
 
  photoIds: string[];

  createdByUserId: string | null;
  createdAt: string; 
 
}

export interface ReviewData {
  id: string;
  userDisplayName: string;
  rating: number;
  text: string;
  CreatedAt: string;
}
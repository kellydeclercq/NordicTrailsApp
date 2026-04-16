export type DifficultyLevel = "Easy" | "Moderate" | "Hard" | "Extreme";
export type CampingType = "Tent" | "Camper" | "Both";

export interface Trail {
  trailId: number;
  title: string;
  shortDescription: string;
  distanceInKm: number;
  difficulty: DifficultyLevel; 
  
  gpxBlobName: string | null; 
  picturesBlobNames: string[];
  
  createdByUserId: string | null; 
  createdAt: string; 
  
  campingSpots: CampingSpot[]; 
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
  id: string | number;
  initials: string;
  name: string;
  date: string;
  rating: number;
  comment: string;
  avatarBg: string;
}
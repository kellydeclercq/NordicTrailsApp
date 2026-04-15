export interface Trail {
  trailId: number;
  title: string;
  shortDescription: string;
  distanceInKm: number;
  difficulty: number; // .NET Enums worden standaard als integers (0, 1, 2...) verstuurd
  
  gpxBlobName: string | null; 
  picturesBlobNames: string[];
  
  createdByUserId: string;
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

  campingType: number; 

 
  photoIds: string[];

  // Identity Server??
  createdByUserId: string | null;
  createdAt: string; 
}

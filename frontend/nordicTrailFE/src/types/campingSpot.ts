import * as Yup from "yup";

// Mock van je C# Enum
export const campingTypes = ["Tent", "Camper", "Both"] as const;
export type CampingType = typeof campingTypes[number];

export interface CampingSpotFormValues {
  name: string;
  description: string;
  addressStreet: string;
  addressHouseNumber: string;
  addressPostalCode: string;
  telephoneNumberCamping: string;
  latitude: number | "";
  longitude: number | "";
  campingType: CampingType;
  pictures: File[];
}

export const CampingSpotSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  description: Yup.string().required("Description is required"),
  addressStreet: Yup.string().nullable(),
  addressHouseNumber: Yup.string().nullable(),
  addressPostalCode: Yup.string().nullable(),
  telephoneNumberCamping: Yup.string().nullable(),
  latitude: Yup.number()
    .typeError("Latitude must be a valid number")
    .min(-90, "Latitude must be between -90 and 90")
    .max(90, "Latitude must be between -90 and 90")
    .required("Latitude is required"),
  longitude: Yup.number()
    .typeError("Longitude must be a valid number")
    .min(-180, "Longitude must be between -180 and 180")
    .max(180, "Longitude must be between -180 and 180")
    .required("Longitude is required"),
  campingType: Yup.string().required("Camping type is required"), //TODO checken met backend
});

import type { FormikProps } from "formik";

export interface CampingFormSectionProps {
  formik: FormikProps<CampingSpotFormValues>;
}

export interface CampingSpotResponse {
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
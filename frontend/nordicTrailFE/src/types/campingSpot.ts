import * as Yup from "yup";
import type { FormikProps } from "formik";
import type { CampingType } from ".";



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
  name: Yup.string()
    .required("A name is required")
    .min(3, "The name must be at least 3 characters long")
    .max(40, "The name cannot exceed 40 characters"),
    
  description: Yup.string()
    .required("A description is required")
    .min(20, "Please provide a more detailed description (min. 20 characters)")
    .max(1000, "The description cannot exceed 1000 characters"),

  addressStreet: Yup.string()
    .max(70, "Street name cannot exceed 70 characters")
    .nullable(),

  addressHouseNumber: Yup.string()
    .max(10, "House number cannot exceed 10 characters")
    .nullable(),

  addressPostalCode: Yup.string()
    .max(10, "Postal code cannot exceed 10 characters")
    .nullable(),

  telephoneNumberCamping: Yup.string()
    .max(20, "Telephone number cannot exceed 20 characters")
    .nullable(),

  latitude: Yup.number()
    .typeError("Latitude must be a valid number")
    .required("Latitude is required")
    .min(-90, "Latitude must be between -90 and 90")
    .max(90, "Latitude must be between -90 and 90"),

  longitude: Yup.number()
    .typeError("Longitude must be a valid number")
    .required("Longitude is required")
    .min(-180, "Longitude must be between -180 and 180")
    .max(180, "Longitude must be between -180 and 180"),

  campingType: Yup.string()
    .required("Please select a camping type"),

  pictures: Yup.array()
    .of(Yup.mixed()) // Kan files bevatten
    .nullable(),
});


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

export type UpdateCampingSpotFormValues = Pick<CampingSpotFormValues, "name" | "description">;
export const UpdateCampingSpotSchema = CampingSpotSchema.pick([
  "name",
  "description",
]);
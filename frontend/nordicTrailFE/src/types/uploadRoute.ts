import type { FormikProps } from "formik";
import * as Yup from "yup";

export const difficultyValues = ["Easy", "Moderate", "Hard", "Extreme"] as const; //TODO out of frontend and get from backend! + nu is die readonly door const
export type DifficultyType = typeof difficultyValues[number];

export interface TrailFormValues {
  title: string;
  shortDescription: string;
  distanceInKm: number | "";
  difficulty: DifficultyType;
  gpxFile: File | null;
  pictures: File[];
  CreatedByUserID: string;
  latitude: number | null;  
  longitude: number | null; 
}

export interface FormSectionProps {
  formik: FormikProps<TrailFormValues>;
}

export const TrailSchema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  shortDescription: Yup.string().max(500, "Description is too long"),
  distanceInKm: Yup.number()
    .positive("Distance must be positive")
    .required("Distance is required"),
  difficulty: Yup.string().required("Difficulty is required"),
  gpxFile: Yup.mixed().required("GPX file is required"),
});

export interface TrailCoords {
  lat: number;
  lon: number;
}
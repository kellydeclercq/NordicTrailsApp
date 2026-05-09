import type { FormikProps } from "formik";
import * as Yup from "yup";
import type { DifficultyLevel } from ".";



export interface TrailFormValues {
  title: string;
  shortDescription: string;
  distanceInKm: number | "";
  difficulty: DifficultyLevel;
  gpxFile: File | null;
  pictures: File[];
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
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
  title: Yup.string()
    .required("Title is required")
    .min(3, "Title must be at least 3 characters")
    .max(30, "Title cannot exceed 30 characters"),

  shortDescription: Yup.string()
    .max(10000, "Description cannot exceed 10000 characters")
    .required("Description is required"),

  distanceInKm: Yup.number()
    .typeError("Distance must be a valid number")
    .required("Distance is required")
    .min(0.01, "Distance must be at least 0.01 km"),

  difficulty: Yup.string()
    .required("Difficulty is required"), 

  gpxFile: Yup.mixed()
    .required("A GPX file is required"),

  pictures: Yup.array()
    .of(Yup.mixed()) // Zorgt dat het files accepteert
    .min(1, "At least one picture is required") 
    .max(5, "Max 5 pictures allowed")
    .required("Pictures are required"),
});

export interface TrailCoords {
  lat: number;
  lon: number;
}
import type { FormikProps } from "formik";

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
}

export interface FormSectionProps {
  formik: FormikProps<TrailFormValues>;
}
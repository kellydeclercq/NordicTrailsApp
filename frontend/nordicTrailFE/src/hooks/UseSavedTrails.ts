import { useContext } from "react";
import { SavedTrailsContext } from "../contexts/SavedTrailsContext";

export const useSavedTrails = () => {
  const savedTrailsContext = useContext(SavedTrailsContext);

  if (!savedTrailsContext) {
    throw new Error("savedTrailsContext must be wrapped in a SavedTrailsProvider");
  }

  return savedTrailsContext;
};

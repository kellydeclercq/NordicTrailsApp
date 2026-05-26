import { createContext, useState, type PropsWithChildren } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useTrailAxios } from "../api/trailApi";
import type { Trail } from "../types";
import { useAuth } from "react-oidc-context";

interface SavedProps {
  // Server State
  savedTrails: Trail[];
  isLoading: boolean;
  
  // UI State
  isEditMode: boolean;
  selectedTrailIds: number[];
  feedbackMessage: string | null;
  
  // Functies
  toggleSaved: (trail: Trail) => void;
  isSaved: (trailId: number) => boolean;
  setEditMode: (active: boolean) => void;
  toggleSelectTrail: (trailId: number) => void;
  deleteSelectedTrails: () => Promise<void>;
  clearFeedback: () => void;
}

// eslint-disable-next-line react-refresh/only-export-components
export const SavedTrailsContext = createContext<SavedProps | null>(null);


const SavedTrailsProvider = ({ children }: PropsWithChildren) => {
  const queryClient = useQueryClient();

  const { user } = useAuth();
  const userId = user?.profile?.sub;

  const QUERY_KEY = ["savedTrails", userId];

  const axiosInstance = useTrailAxios();

  //local UI state
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedTrailIds, setSelectedTrailIds] = useState<number[]>([]);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  // helpt omfeedback tijdelijk te tonen
  const showFeedback = (message: string) => {
    setFeedbackMessage(message);
    setTimeout(() => setFeedbackMessage(null), 3000);
  };

  const clearFeedback = () => setFeedbackMessage(null);

  // GET
  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: async () =>
      await axiosInstance.get<Trail[]>(`user/${userId}/saved-trails`, {}),
    enabled: !!userId, // Zeker weten deze er zijn voordat we fetchen
  });

  // makes sure undefined doest come in list and we have a default empty array
  const savedTrails = data?.data || [];

  // POST
  const addMutation = useMutation({
    mutationFn: async (trailId: number) =>
      await axiosInstance.post("user/saved-trails", { trailId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
      showFeedback("Trail saved successfully!");
    },
  });

  // DELETE
  const deleteMutation = useMutation({
    mutationFn: async (trailId: number) =>
      await axiosInstance.delete(`user/${userId}/saved-trails/${trailId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
      showFeedback("Trail removed from saved list.");
    },
  });

  const isSaved = (trailId: number) =>
    savedTrails.some((t) => t.trailId === trailId);

  const toggleSaved = (trail: Trail) => {
    if (isSaved(trail.trailId)) {
      deleteMutation.mutate(trail.trailId);
    } else {
      addMutation.mutate(trail.trailId);
    }
  };

  // BATCH DELETEE LOGIC 
  const setEditMode = (active: boolean) => {
    setIsEditMode(active);
    if (!active) setSelectedTrailIds([]); // empyt selection when exiting edit mode
  };

  //adding id to selection or removing it if it's already there
  //save in memory until user confirms deletion
  const toggleSelectTrail = (trailId: number) => {
    setSelectedTrailIds((prev) =>
      prev.includes(trailId)
        ? prev.filter((id) => id !== trailId) // if already selected, unselect it
        : [...prev, trailId], // if not selected, add to selection
    );
  };

  const deleteSelectedTrails = async () => {
    if (selectedTrailIds.length === 0) return;

    try {
      await axiosInstance.delete(`user/${userId}/saved-trails/batch`, {
        data: { trailIds: selectedTrailIds },
      });

      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
      showFeedback(`${selectedTrailIds.length} trails deleted.`);
      setEditMode(false);
    } catch {
      showFeedback("Error deleting trails. Please try again.");
    }
  };

  return (
    <SavedTrailsContext.Provider
      value={{
        savedTrails,
        isLoading,
        isEditMode,
        selectedTrailIds,
        feedbackMessage,
        toggleSaved,
        isSaved,
        setEditMode,
        toggleSelectTrail,
        deleteSelectedTrails,
        clearFeedback,
      }}
    >
      {children}
    </SavedTrailsContext.Provider>
  );
};;;

export default SavedTrailsProvider;

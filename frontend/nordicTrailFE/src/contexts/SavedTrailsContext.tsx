import { createContext, type PropsWithChildren } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useTrailAxios } from "../api/trailApi";
import type { Trail } from "../types";
import { useAuth } from "react-oidc-context";

interface SavedProps {
  savedTrails: Trail[];
  isLoading: boolean;
  toggleSaved: (trail: Trail) => void;
  isSaved: (trailId: number) => boolean;
}

// eslint-disable-next-line react-refresh/only-export-components
export const SavedTrailsContext = createContext<SavedProps | null>(null);


const SavedTrailsProvider = ({ children }: PropsWithChildren) => {
  const queryClient = useQueryClient();

  const { user } = useAuth();
  const userId = user?.profile?.sub;


  const QUERY_KEY = ["savedTrails", userId];

  const axiosInstance = useTrailAxios();

  // GET
  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: async () =>
      await axiosInstance.get<Trail[]>(`user/${userId}/saved-trails`, {}),
    enabled: !!userId, // Zeker weten deze er zijn voordat we fetchen
  });

  // voorkomtundefined als de data nog aan het laden is
  const savedTrails = data?.data || [];

  // POST
  const addMutation = useMutation({
    mutationFn: async (trailId: number) =>
      await axiosInstance.post(
        "user/saved-trails",
        { userId, trailId },
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
    },
  });

  // DELETE
  const deleteMutation = useMutation({
    mutationFn: async (trailId: number) =>
      await axiosInstance.delete(`user/${userId}/saved-trails/${trailId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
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

  return (
    <SavedTrailsContext.Provider
      value={{
        savedTrails,
        isLoading,
        toggleSaved,
        isSaved,
      }}
    >
      {children}
    </SavedTrailsContext.Provider>
  );
};

export default SavedTrailsProvider;

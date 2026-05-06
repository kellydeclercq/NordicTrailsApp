import { createContext, type PropsWithChildren } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { trailAxios } from "../api/trailApi";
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
  const token = user?.access_token; 

  const QUERY_KEY = ["savedTrails", userId];

  // GET
  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEY,
    // FIX: async toegevoegd en token veilig meegestuurd
    queryFn: async () =>
      await trailAxios.get<Trail[]>(`user/${userId}/saved-trails`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    enabled: !!userId && !!token, // Zeker weten dat beide er zijn voordat we fetchen
  });

  // FIX: Voorkom de "undefined" crash als de data nog aan het laden is
  const savedTrails = data?.data || [];

  // POST
  const addMutation = useMutation({
    // FIX: async toegevoegd en Authorization header meegegeven
    mutationFn: async (trailId: number) =>
      await trailAxios.post(
        "user/saved-trails",
        { userId, trailId },
        { headers: { Authorization: `Bearer ${token}` } },
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
    },
  });

  // DELETE
  const deleteMutation = useMutation({
    mutationFn: async (trailId: number) =>
      await trailAxios.delete(`user/${userId}/saved-trails/${trailId}`, {
        headers: { Authorization: `Bearer ${token}` },
      }),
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

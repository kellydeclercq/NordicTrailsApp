import { createContext, type PropsWithChildren } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { trailAxios } from "../api/trailApi";
import type { Trail } from "../types";
import { useAuthorization } from "../hooks/UseAuthorization";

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

  //TODO  Hardcoded UserID voor testen (later uit AuthContext halen)
  const {user} = useAuthorization();
  const userId = user?.id;
  console.log("User ID in SavedTrailsProvider:", userId); // Debugging log

  const QUERY_KEY = ["savedTrails", userId];

  // GET
  const { data: savedTrails = [], isLoading } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: async () => {
      const response = await trailAxios.get<Trail[]>(
        `user/${userId}/saved-trails`,
      );
      return response.data;
    },
    enabled: !!userId, //pas doen als de userId beschikbaar is, anders krijg je een foutmelding omdat je een request doet met een undefined userId
  });

  // POST best altijd parameters in de body (REST)
  const addMutation = useMutation({
    mutationFn: (trailId: number) =>
      trailAxios.post("user/saved-trails", { userId, trailId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
    },
  });

  // DELETE
  // Je krijgt gewoon een ok terug: als lijst veranderd is, is de cache verouderd en moet dus de cache geupdate worden
  //zonder invalidateQueries zou verwidjerde item op scherm blijven tot we pagina refreshen
  const deleteMutation = useMutation({
    mutationFn: (trailId: number) =>
      trailAxios.delete(`user/${userId}/saved-trails/${trailId}`),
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

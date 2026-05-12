import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { trailAxios } from "../api/trailApi";
import { useAuth } from "react-oidc-context";

export const useDeleteTrail = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
    const { user } = useAuth();
    const token = user?.access_token;

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await trailAxios.delete(`/trails/${id}`,
         {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      return response.data;
    },
    onSuccess: () => {
      // cache
      queryClient.invalidateQueries({ queryKey: ["trails"] });
      alert("Trail deleted successfully.");
      // Redirect 
      navigate("/");
    },
    onError: (error) => {
      console.error("Error deleting trail:", error);
      alert("Failed to delete the trail. Please try again later.");
    },
  });

  // 
  const handleDeleteClick = (id: number) => {
    if (window.confirm("Are you sure you want to delete this trail? This action cannot be undone.")) {
      deleteMutation.mutate(id);
    }
  };

  return {
    handleDeleteClick,
    isDeleting: deleteMutation.isPending,
  };
};
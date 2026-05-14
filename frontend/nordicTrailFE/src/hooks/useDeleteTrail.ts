import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useTrailAxios } from "../api/trailApi";



export const useDeleteTrail = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const axiosInstance = useTrailAxios();

  const deleteMutation = useMutation(
    {
    mutationFn: async (id: number) => {
      const response = await axiosInstance.delete(`/trails/${id}`,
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
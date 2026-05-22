import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useTrailAxios } from "../api/trailApi";
import type { AxiosError } from "axios";


const getUploadErrorMessage = (error: AxiosError): string => {
  const status = error.response?.status;

  if (status === 401 || status == 403) {
    return "You are not allowed to delete this trail";
  }
   if (status === 404) {
    return "The trail you tried to delete does not exist.";
  }

  if (status === 500) {
    return "The server was not able to delete the trail or it's pictures"
  }

  return "Something went wrong while deleting the trail. Please try again later.";
};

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
    onError: (error: AxiosError) => {
      alert(getUploadErrorMessage(error));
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
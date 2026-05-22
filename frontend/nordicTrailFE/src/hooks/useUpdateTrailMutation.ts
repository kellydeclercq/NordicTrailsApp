import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as Yup from "yup";
import { trailAxios } from "../api/trailApi";
import type { AxiosError } from "axios";

export const UpdateTrailScheme = Yup.object().shape({
  title: Yup.string()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title is too long")
    .required("Title is required"),
  description: Yup.string()
    .min(5, "Description must be at least 5 characters")
    .max(1000, "Description can be at max 1000 characters")
    .nullable(),
});

interface UpdateTrailData {
  trailId: number;
  title?: string;
  description?: string;
}


const getUploadErrorMessage = (error: AxiosError): string => {
  const status = error.response?.status;
  
 
  if (status === 403) {
    return "You are not authorized to update this trail.";
  }
   if (status === 400) {
    return "The submitted data is not valid.";
  }
  if (status === 500) {
      return "ServerError. Something went wrong while updating your data.";
  }

  return "Something went wrong while updating the trail. Please try again later.";
};

export const useUpdateTrailMutation = (onSuccessCallback: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (patchData: UpdateTrailData) => {
      const response = await trailAxios.patch(`/trails`, patchData);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trails"] });
      onSuccessCallback();
    },
    onError: (error: AxiosError) => {
      alert(getUploadErrorMessage(error))
    },
  });
};
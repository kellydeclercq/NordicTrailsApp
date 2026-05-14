import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as Yup from "yup";
import { useTrailAxios } from "../api/trailApi";
import type { AxiosError } from "axios";


export const ProfileSchema = Yup.object().shape({
  displayName: Yup.string()
    .min(3, "Username must be at least 3 characters")
    .max(30, "Username is too long")
    .nullable("Username is required"),
  phoneNumber: Yup.string()
    .min(5, "Phone number must be at least 5 characters")
    .max(20, "Phone number can be at max 20 characters")
    .matches(/^\+?[0-9\s\-()]+$/, "Invalid phone number format")
    .nullable(),
});



// API Call (Mutation)
export const useUpdateProfileMutation = (onSuccessCallback: () => void) => {
  const queryClient = useQueryClient();
  const axiosInstance = useTrailAxios();

  return useMutation({
    mutationFn: async (patchData: { displayName?: string; phoneNumber?: string }) => {
      const response = await axiosInstance.patch("/user/profile", patchData, 
      );
      return response.data;
    },
    onSuccess: () => {
      // Ververs
      queryClient.invalidateQueries({ queryKey: ["userProfile"] });
      // signaal terug aan de component (sluit de edit velden)
      onSuccessCallback(); 
    },
    onError: (error: AxiosError) => {
      console.error("Error updating profile:", error);
    },
  });
};
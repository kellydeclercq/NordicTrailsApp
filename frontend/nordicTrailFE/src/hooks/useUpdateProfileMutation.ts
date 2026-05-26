import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as Yup from "yup";
import { useTrailAxios } from "../api/trailApi";
import { AxiosError } from "axios";
import type { UserProfileData } from "../types/User";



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

type ProfilePatchData = { 
  displayName?: string; 
  phoneNumber?: string; 
};


// API Call (Mutation)
export const useUpdateProfileMutation = (onSuccessCallback: () => void) => {
  const queryClient = useQueryClient();
  const axiosInstance = useTrailAxios();
  
 //defining the mutation and what the mutation will return, in this case the updated user profile data, and the error type if it fails
  return useMutation<UserProfileData, AxiosError, ProfilePatchData>({
    mutationFn: async (patchData) => {
      const response = await axiosInstance.patch("/user/profile", patchData, 
      );
      return response.data;
    },
    onSuccess: () => {
      // refresh
      queryClient.invalidateQueries({ queryKey: ["userProfile"] });
      // signa back to component to close the edit mode
      onSuccessCallback(); 
    },
    onError: (error: AxiosError) => {
      console.error("Error updating profile:", error);
    },
  });
};
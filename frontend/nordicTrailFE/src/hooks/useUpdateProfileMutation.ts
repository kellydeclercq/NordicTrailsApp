import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "react-oidc-context";
import * as Yup from "yup";
import { trailAxios } from "../api/trailApi";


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
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (patchData: { displayName?: string; phoneNumber?: string }) => {
      const response = await trailAxios.patch("/user/profile", patchData, {
        headers: {
          Authorization: `Bearer ${user?.access_token}`,
        },
      });
      return response.data;
    },
    onSuccess: () => {
      // Ververs de data wereldwijd
      queryClient.invalidateQueries({ queryKey: ["userProfile"] });
      // Geef een seintje terug aan de component (sluit de edit velden)
      onSuccessCallback(); 
    },
    onError: (error) => {
      console.error("Error updating profile:", error);
    },
  });
};
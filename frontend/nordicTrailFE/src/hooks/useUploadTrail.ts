import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { useAuth } from "react-oidc-context";
import { AxiosError } from "axios";
import { trailAxios } from "../api/trailApi";
import type { Trail } from "../types";

export const useUploadTrail = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const uploadTrailMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await trailAxios.post("trails", formData, {
        headers: {
          Authorization: `Bearer ${user?.access_token}`,
        },
      });
      return response.data;
    },
    onSuccess: (data: Trail) => {
      const newTrailId: number = data.trailId;
      navigate(`/trails/${newTrailId}`);
    },
    onError: (error: AxiosError) => {
      console.error("Error uploading trail:", error);
      if (error.response?.status === 400) {
        alert(
          "Oops! The entered data is not valid. Check if all fields and the GPX file are correct."
        );
      } else {
        alert(
          "Something went wrong while uploading the route. Please try again later."
        );
      }
    },
  });

  return uploadTrailMutation;
};
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { useAuth } from "react-oidc-context";
import { AxiosError } from "axios";
import { trailAxios } from "../api/trailApi";
import type { Trail } from "../types";


const getUploadErrorMessage = (error: AxiosError): string => {
  const status = error.response?.status;
  const body = error.response?.data;
  const message = typeof body === "string" ? body : "";

  if (!error.response) {
    return "Unable to reach the server. Check your internet connection and try again.";
  }

  if (status === 400) {
    return "The submitted data is not valid. Check that all fields and the GPX file are correct.";
  }

  if (status === 500) {
    if (message.startsWith("File storage failed")) {
      return "Your files could not be saved. Please try uploading again.";
    }
    if (message.startsWith("Database error")) {
      return "The trail could not be saved due to a server error. Please try again later.";
    }
  }

  return "Something went wrong while uploading the trail. Please try again later.";
};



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
     alert(getUploadErrorMessage(error));
    },
  });

  return uploadTrailMutation;
};
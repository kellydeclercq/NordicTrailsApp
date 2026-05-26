import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useTrailAxios } from "../api/trailApi";
import {
  UpdateCampingSpotSchema,
  type CampingSpotResponse,
  type UpdateCampingSpotFormValues,
} from "../types/campingSpot";
import type { CampingSpot } from "../types";
import { useFormik } from "formik";
import { isAxiosError, type AxiosError } from "axios";

//TODO errors aan alle calls toevoegen + afstemmen met backend

const noInternetAlert = () => {
   alert(
          "Network error: Could not reach the server. Please check your internet connection.",
        );
}

// GET
export const useGetCampingSpots = (enabled: boolean) => {
  const axiosInstance = useTrailAxios();

  return useQuery({
    queryKey: ["campingspots"],
    queryFn: () =>
      axiosInstance
        .get<CampingSpotResponse[]>("/campingspots")
        .then((res) => res.data),
    enabled: enabled,
  });
};

// POST
export const useCreateCampingSpot = (trailId: string | undefined) => {
  const axiosInstance = useTrailAxios();

  return useMutation({
    mutationFn: (formData: FormData) =>
      axiosInstance.post<CampingSpotResponse>(
        `campingspots/trail/${trailId}`,
        formData,
      ),
    onError: (error: Error | AxiosError) => {
      if (isAxiosError(error) && error.response) {
        const status = error.response.status;
        const backendMessage = error.response.data;

        if (status === 400) {
          const errorMessage =
            typeof backendMessage === "string"
              ? backendMessage
              : "Invalid data provided. Please check your input and try again.";
          alert(`Error: ${errorMessage}`);
        } else if (status === 401 || status === 403) {
          alert("You do not have permission to create a camping spot.");
        } else if (status === 500) {
          alert(
            "Oops! Something went wrong on the server. Please try again later.",
          );
        } else {
          alert("Could not create the camping spot due to an unknown error.");
        }
      } else {
       noInternetAlert();
      }
    },
  });
};

// POST: existing
export const useLinkCampingSpot = (trailId: string | undefined) => {
  const axiosInstance = useTrailAxios();

  return useMutation({
    mutationFn: (spotId: number) =>
      axiosInstance.put(`campingspots/${trailId}/add/${spotId}`, {}),
    onError: (error: AxiosError) => {
      const status = error.response?.status;
      const backendMessage = error.response?.data;
      if (isAxiosError(error) && error.response) {
        if (status === 404) {
          alert("Trail or camping spot not found.");
        } else if (status === 500) {
          if (
            typeof backendMessage === "string" &&
            backendMessage.trim() !== ""
          ) {
            alert(backendMessage);
          } else {
            alert("Server error: Could not link the camping spot.");
          }
        } else {
          alert("An error occurred while linking!");
        }
      } else {
       noInternetAlert();
      }
    },
  });
};

// GET op id
export const useGetCampingSpotById = (campingSpotId: string | undefined) => {
  const axiosInstance = useTrailAxios();

  return useQuery({
    queryKey: ["campingspot", campingSpotId],
    queryFn: () =>
      axiosInstance
        .get<CampingSpot>(`/campingspots/${campingSpotId}`)
        .then((res) => res.data),
    enabled: !!campingSpotId,
  });
};

// PATCH (Update)
export const useUpdateCampingSpot = (campingSpotId: string | undefined) => {
  const axiosInstance = useTrailAxios();

  return useMutation({
    mutationFn: (values: { name: string; description: string }) =>
      axiosInstance.patch(`/campingspots/${campingSpotId}`, values),
  });
};

// DELETE
export const useDeleteCampingSpot = (campingSpotId: string | undefined) => {
  const axiosInstance = useTrailAxios();

  return useMutation({
    mutationFn: () => axiosInstance.delete(`/campingspots/${campingSpotId}`),
  });
};

export const useEditCampingSpotForm = (
  campingSpotId: string | undefined,
  campSpot: CampingSpot | undefined,
  onSuccessCallback: () => void,
) => {
  const queryClient = useQueryClient();

  const updateSpotMutation = useUpdateCampingSpot(campingSpotId);

  const formik = useFormik<UpdateCampingSpotFormValues>({
    enableReinitialize: true,
    initialValues: {
      name: campSpot?.name || "",
      description: campSpot?.description || "",
    },
    validationSchema: UpdateCampingSpotSchema,
    onSubmit: (values) => {
      updateSpotMutation.mutate(values, {
        onSuccess: () => {
          onSuccessCallback();
          queryClient.invalidateQueries({
            queryKey: ["campingspot", campingSpotId],
          });
        },
        onError: () => alert("Could not update the campingspot"),
      });
    },
  });

  return { formik, isSaving: updateSpotMutation.isPending };
};

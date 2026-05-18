import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useTrailAxios } from "../api/trailApi";
import { UpdateCampingSpotSchema, type CampingSpotResponse, type UpdateCampingSpotFormValues } from "../types/campingSpot";
import type { CampingSpot } from "../types";
import { useFormik } from "formik";


// GET
export const useGetCampingSpots = (enabled: boolean) => {
  const axiosInstance = useTrailAxios();
  
  return useQuery({
    queryKey: ["campingspots"],
    queryFn: () => axiosInstance.get<CampingSpotResponse[]>("/campingspots").then((res) => res.data),
    enabled: enabled, 
  });
};

// POST
export const useCreateCampingSpot = (trailId: string | undefined) => {
  const axiosInstance = useTrailAxios();
  
  return useMutation({
    mutationFn: (formData: FormData) =>
      axiosInstance.post<CampingSpotResponse>(`trails/${trailId}/campingspots`, formData),
  });
};

// POST: existing
export const useLinkCampingSpot = (trailId: string | undefined) => {
  const axiosInstance = useTrailAxios();
  
  return useMutation({
    mutationFn: (spotId: number) =>
      axiosInstance.post(`trails/${trailId}/campingspots/add/${spotId}`, {}),
  });
};

// GET op id
export const useGetCampingSpotById = (campingSpotId: string | undefined) => {
  const axiosInstance = useTrailAxios();
  
  return useQuery({
    queryKey: ["campingspot", campingSpotId],
    queryFn: () => axiosInstance.get<CampingSpot>(`/campingspots/${campingSpotId}`).then((res) => res.data),
    enabled: !!campingSpotId, 
  });
};

// PUT (Update)
export const useUpdateCampingSpot = (campingSpotId: string | undefined) => {
  const axiosInstance = useTrailAxios();
  
  return useMutation({
    mutationFn: (values: { name: string; description: string }) =>
      axiosInstance.put(`/campingspots/${campingSpotId}`, values),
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
  onSuccessCallback: () => void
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
          queryClient.invalidateQueries({ queryKey: ["campingspot", campingSpotId] }); 
        },
        onError: () => alert("Kon de camping niet updaten."),
      });
    },
  });

  return { formik, isSaving: updateSpotMutation.isPending };
};
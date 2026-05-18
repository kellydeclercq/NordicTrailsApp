import { useQuery, useMutation } from "@tanstack/react-query";
import { useTrailAxios } from "../api/trailApi";
import type { CampingSpotResponse } from "../types/campingSpot";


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
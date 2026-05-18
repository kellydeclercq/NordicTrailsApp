import { useQuery } from "@tanstack/react-query";
import { useTrailAxios } from "../api/trailApi";
import type { Trail } from "../types";
import { useAuth } from "react-oidc-context";
import type { CampingSpotResponse } from "../types/campingSpot";


export const useGetCreatedTrails = () => {
  const axiosInstance = useTrailAxios();
  const {user} = useAuth();
  
  return useQuery({
    queryKey: ["trails", user?.profile.sub ],
    queryFn: () => axiosInstance.get<Trail[]>(`user/${user?.profile.sub}/created-trails`).then((res) => res.data), 
  });
};

export const useGetCreatedCampingspots = () => {
  const axiosInstance = useTrailAxios();
  const {user} = useAuth();
  
  return useQuery({
    queryKey: ["campingspots", user?.profile.sub ],
    queryFn: () => axiosInstance.get<CampingSpotResponse[]>(`user/${user?.profile.sub}/created-campingspots`).then((res) => res.data), 
  });
};
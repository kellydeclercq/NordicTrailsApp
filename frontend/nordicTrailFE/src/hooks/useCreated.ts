import { useQuery } from "@tanstack/react-query";
import { useTrailAxios } from "../api/trailApi";
import type { Trail } from "../types";
import { useAuth } from "react-oidc-context";


export const useGetCreatedTrails = () => {
  const axiosInstance = useTrailAxios();
  const {user} = useAuth();
  
  return useQuery({
    queryKey: ["trails", ],
    queryFn: () => axiosInstance.get<Trail[]>(`user/${user?.profile.sub}/created-trails`).then((res) => res.data), 
  });
};
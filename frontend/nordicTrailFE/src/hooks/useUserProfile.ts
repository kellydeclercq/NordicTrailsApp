import { useQuery } from "@tanstack/react-query";
import { useAuth } from "react-oidc-context";
import { useTrailAxios } from "../api/trailApi";
import type { UserProfileData } from "../types/User";



export const useUserProfile = () => {
  const { user } = useAuth();
  const userId = user?.profile?.sub;
  const token = user?.access_token;

  const axiosInstance = useTrailAxios();

  return useQuery({
    queryKey: ["userProfile", userId],
    queryFn: async () => {
      const response = await axiosInstance.get<UserProfileData>(
        `/user/${userId}/profile`,
      );
      return response.data;
    },
    //  only retrieve when we have a user and token
    enabled: !!userId && !!token,
  });
};




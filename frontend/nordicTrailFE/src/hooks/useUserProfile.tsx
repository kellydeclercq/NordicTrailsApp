import { useQuery } from "@tanstack/react-query";
import { useAuth } from "react-oidc-context";
import { trailAxios } from "../api/trailApi";
import type { UserProfileData } from "../types/User";



export const useUserProfile = () => {
  const { user } = useAuth();
  const userId = user?.profile?.sub;
  const token = user?.access_token;

  // We returnen direct het resultaat van useQuery
  return useQuery({
    queryKey: ["userProfile", userId],
    queryFn: async () => {
      const response = await trailAxios.get<UserProfileData>(
        `/user/${userId}/profile`,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      return response.data;
    },
    // Alleen ophalen als we daadwerkelijk een ingelogde user hebben
    enabled: !!userId && !!token,
  });
};



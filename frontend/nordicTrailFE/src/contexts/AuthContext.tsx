import { createContext, useEffect, type PropsWithChildren } from "react";
import { useQuery } from "@tanstack/react-query";
import type { AuthContextProps, UserProfile } from "../types/Authorization";
import { useAuth } from "react-oidc-context";
import { trailAxios } from "../api/trailApi";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextProps | null>(null);

//TODO backend aanspreken voor userprofile
const AuthProvider = ({ children }: PropsWithChildren) => {
 
  //IS
  const auth = useAuth();
  const userId = auth.user?.profile.sub;

  useEffect(() => {
    if (auth.user?.access_token) {
      // ingelogd: zet de standaard header 
      trailAxios.defaults.headers.common["Authorization"] =
        `Bearer ${auth.user.access_token}`;
    } else {
      // uitloggen: verwijder de header weer voor de veiligheid
      delete trailAxios.defaults.headers.common["Authorization"];
    }
  }, [auth.user?.access_token]);


  const {
    data: user,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["userProfile", userId],
    queryFn: async () => {
      // Extra check
      if (!auth.user?.access_token) throw new Error("No access token found");

      const response = await trailAxios.get<UserProfile>(`/user/${userId}/profile`);
      return response.data;
      
    },
    // Query alleen uitvoeren als we ingelogd zijn via IS en een userId hebben
    enabled: !!userId && auth.isAuthenticated,
  });

  const refreshUser = async () => {
    await refetch();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        // Het is pas klaar als Identity Server én jouw User API klaar zijn
        isLoading: auth.isLoading || isLoading,
        // Pas geauthenticeerd als beide systemen groen licht geven
        isAuthenticated: auth.isAuthenticated && !!user,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
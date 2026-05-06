import { createContext, useEffect, type PropsWithChildren } from "react";
import { useQuery } from "@tanstack/react-query";
import type { AuthContextProps, UserProfile } from "../types/Authorization";
import { useAuth } from "react-oidc-context";
import { trailAxios } from "../api/trailApi";
import { reviewAxios } from "../api/communityApi";
import type { InternalAxiosRequestConfig } from "axios";


// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextProps | null>(null);

const AuthProvider = ({ children }: PropsWithChildren) => {
  const auth = useAuth();
  const userId = auth.user?.profile.sub;

  // Interceptor injecteert het token op het moment van de request zelf
  //TODO dit werkt niet zo goed
  // komt dit door de rerenders?
  useEffect(() => {
    const addToken = (
      config: InternalAxiosRequestConfig
    ) => {
      if (auth.user?.access_token) {
        config.headers.Authorization = `Bearer ${auth.user.access_token}`;
      }
      return config;
    };

    const trailId = trailAxios.interceptors.request.use(addToken);
    const reviewId = reviewAxios.interceptors.request.use(addToken);

    return () => {
      trailAxios.interceptors.request.eject(trailId);
      reviewAxios.interceptors.request.eject(reviewId);
    };
  }, [auth.user?.access_token]);

  const tokenRoles = auth.user?.profile?.role;
  const isAdmin = Array.isArray(tokenRoles)
    ? tokenRoles.includes("admin")
    : tokenRoles === "admin";  

    console.log("Is Admin:", isAdmin);
    
    
   
  const {
    data: user,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["userProfile", userId],
    queryFn: async () => {
      if (!auth.user?.access_token) throw new Error("No access token found"); //TODO necessary?
      const response = await trailAxios.get<UserProfile>(
        `/user/${userId}/profile`,
      );
      return { ...response.data, isAdmin };
    },
    enabled: !!userId && auth.isAuthenticated,
  });
 console.log("User name backend:", auth.user?.profile?.preferred_username);
 console.log("User roles from token:", user?.isPayingMember);

  const refreshUser = async () => {
    await refetch();
  };

  if (auth.isLoading) return null;

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading: auth.isLoading || isLoading,
        isAuthenticated: auth.isAuthenticated && !!user,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

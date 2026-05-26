import Axios, { AxiosError } from "axios";
import { useEffect } from "react";
import { useAuth } from "react-oidc-context";

export const trailAxios = Axios.create({
  baseURL: import.meta.env.VITE_TRAIL_API_URL,
});

export const useTrailAxios = () => {
  const { user, signinRedirect } = useAuth();

//interceptor enables the token to be sent with every request 
  useEffect(() => {
    const requestIntercept = trailAxios.interceptors.request.use(
      (config) => {
        if (user?.access_token) {
          config.headers["Authorization"] = `Bearer ${user.access_token}`;
        }
        return config;
      },
      (error: AxiosError) => Promise.reject(error)  
    );

    const responseIntercept = trailAxios.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {               
        if (error.response?.status === 401) {
          console.warn("Session expired. Redirecting to login...");
          await signinRedirect();
        }
        return Promise.reject(error);
      }
    );

    // cleanup when component unmounts
    return () => {
      trailAxios.interceptors.request.eject(requestIntercept); //cleanup
      trailAxios.interceptors.response.eject(responseIntercept);
    };
  }, [user?.access_token, signinRedirect]);

  return trailAxios;
};
import axios, { AxiosError } from "axios";
import { useEffect } from "react";
import { useAuth } from "react-oidc-context";

export const reviewAxios = axios.create({
  baseURL: import.meta.env.VITE_REVIEW_API_URL,
});

export const useReviewAxios = () => {
  const { user, signinRedirect } = useAuth();

  //interceptor enables the token to be sent with every request 
  useEffect(() => {
    const requestIntercept = reviewAxios.interceptors.request.use(
      (config) => {
        if (user?.access_token) {
          config.headers["Authorization"] = `Bearer ${user.access_token}`;
        }
        return config;
      },
      (error: AxiosError) => Promise.reject(error)  
    );

    // redirect to login when token is expired
    const responseIntercept = reviewAxios.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {               
        if (error.response?.status === 401) {
          console.warn("Session expired. Redirecting to login...");
          await signinRedirect();
        }
        return Promise.reject(error);
      }
    );

    return () => {
      reviewAxios.interceptors.request.eject(requestIntercept); // Clean up the interceptor on unmount
      reviewAxios.interceptors.response.eject(responseIntercept);
    };
  }, [user?.access_token, signinRedirect]);

  return reviewAxios;
};
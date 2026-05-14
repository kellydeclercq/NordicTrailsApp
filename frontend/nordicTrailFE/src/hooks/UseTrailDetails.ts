import { useQuery } from "@tanstack/react-query";
import { useTrailAxios } from "../api/trailApi";
import placeHolderbg from "../assets/placeholderBg.jpg";
import type { Trail } from "../types";
import { useAuth } from "react-oidc-context";
import axios from "axios";


export const useTrailDetails = (trailId: string | undefined) => {
const auth = useAuth();
const axiosInstance = useTrailAxios()
  const {
    data: trailData,
    isError,
    error,
    isLoading: isTrailLoading,
  } = useQuery({
    queryKey: ["trails", trailId],
    queryFn: () => axiosInstance.get<Trail>(`/trails/${trailId}`
    ),
    enabled: !!trailId && !!auth.isAuthenticated, //wacht met fetchen tot 
  });

  const trail = trailData?.data;
  let errorMessage: string | null = null;
  let statusCode: number | undefined = undefined;

  if (isError) {
    errorMessage = "An unexpected error occurred while loading the trail.";
    
    if (axios.isAxiosError(error)) {
      statusCode = error.response?.status;
      
      if (statusCode === 404) {
        errorMessage = "Oops! This trail does not exist (anymore).";
      } 
      } else if (statusCode === 401 || statusCode === 403) {
        errorMessage = "You do not have permission to view this trail.";
      } else if (statusCode && statusCode >= 500) {
        errorMessage = "Our servers are currently experiencing issues. Please try again later.";
      } 
  }


 const url = import.meta.env.VITE_TRAIL_API_URL
  
  const headerImageUrl =
    trail?.picturesBlobNames?.length && trail.picturesBlobNames.length > 0
      ? `${url}/trails/photos/${trail.picturesBlobNames[0]}`
      : placeHolderbg;

  const galleryImages =
    trail?.picturesBlobNames?.map((blobName) => {
      const photoUrl = `${url}/trails/photos/${blobName}`;
      return {
        original: photoUrl,
        thumbnail: photoUrl,
        originalAlt: trail.title,
        thumbnailAlt: `${trail.title} thumbnail`,
      };
    }) || [];

  const estimatedHours = trail ? Math.floor(trail.distanceInKm / 3) : 0;
  const estimatedMinutes = trail ? Math.round((trail.distanceInKm / 3 - estimatedHours) * 60) : 0;
  const isLongText = trail?.shortDescription ? trail.shortDescription.length > 300 : false; 
  //TODO eruit halen en in trailobject steken

  return {
    trail,
    isLoading: isTrailLoading ,
    isError: !!errorMessage, // Zet isError op true als we een errorMessage hebben
    errorMessage,                      
    headerImageUrl,
    galleryImages,
    estimatedHours,
    estimatedMinutes,
    isLongText,
  };
};
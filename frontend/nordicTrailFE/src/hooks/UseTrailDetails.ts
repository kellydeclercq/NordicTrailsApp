import { useQuery } from "@tanstack/react-query";
import { trailAxios } from "../api/trailApi";
import { getTrailCoordinates } from "../utils/gpxHelper";
import placeHolderbg from "../assets/placeholderBg.jpg";
import type { Trail } from "../types";


export const useTrailDetails = (trailId: string | undefined) => {

  const {
    data: trailData,
    isError,
    error,
    isLoading: isTrailLoading,
  } = useQuery({
    queryKey: ["trails", trailId],
    queryFn: () => trailAxios.get<Trail>(`/trails/${trailId}`),
    enabled: !!trailId,
  });

  const trail = trailData?.data;

  
  const { data: coords, isLoading: isCoordsLoading } = useQuery({
    queryKey: ["gpx-coords", trail?.gpxBlobName],
    queryFn: () => getTrailCoordinates(trail!.gpxBlobName!),
    enabled: !!trail?.gpxBlobName,
  });

 
  
  const headerImageUrl =
    trail?.picturesBlobNames?.length && trail.picturesBlobNames.length > 0
      ? `http://localhost:5175/trails/photos/${trail.picturesBlobNames[0]}`
      : placeHolderbg;

  const galleryImages =
    trail?.picturesBlobNames?.map((blobName) => {
      const photoUrl = `http://localhost:5175/trails/photos/${blobName}`;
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

  return {
    trail,
    coords,
    isLoading: isTrailLoading || isCoordsLoading,
    isError,
    error,
    headerImageUrl,
    galleryImages,
    estimatedHours,
    estimatedMinutes,
    isLongText,
  };
};
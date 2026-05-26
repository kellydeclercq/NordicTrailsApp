import { useState } from "react";
import { AxiosError } from "axios";
import { useTrailAxios } from "../api/trailApi";

export const useDownloadGpx = () => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const axiosInstance = useTrailAxios();

  const downloadGpx = async (gpxBlobName: string | null | undefined) => {
    if (!gpxBlobName) return;

    try {
      setIsDownloading(true);
      setDownloadError(null); 
      
      const response = await axiosInstance.get(`/export/gpx/${gpxBlobName}`, {
        responseType: "blob",
      });

      const blob = new Blob([response.data]);
      const url = window.URL.createObjectURL(blob); 

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", gpxBlobName); 
      document.body.appendChild(link);
      link.click();

      // clean up
      link.parentNode?.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      if (error instanceof AxiosError) {
        let backendMessage = "An unexpected error occurred.";

        if (error.response?.data instanceof Blob) {
          backendMessage = await error.response.data.text();
        } else if (typeof error.response?.data === "string") {
          backendMessage = error.response.data;
        }

        if (error.response?.status === 402) {        
          setDownloadError("Payment required! Upgrade your account to download GPX files.");
        } else if (error.response?.status === 401) {
          setDownloadError("Your session expired. Please log in again.");
        } else if (error.response?.status === 404) {
          setDownloadError("File not found on the server.");
        } else {
          setDownloadError(backendMessage);
        }
      } else {
        setDownloadError("Something went wrong while downloading.");
      }
    } finally {
      setIsDownloading(false);
    }
  };

  return { downloadGpx, isDownloading, downloadError };
};
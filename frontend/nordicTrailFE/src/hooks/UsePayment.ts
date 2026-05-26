import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import {  useTrailAxios } from "../api/trailApi"; 
import { useAuth } from "react-oidc-context";

interface PayWithStripeResponse {
  url: string;
}

export const usePayment = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const paymentStatus = searchParams.get("payment");
  const { user } = useAuth();
  const userId = user?.profile?.sub;
  const token = user?.access_token;

  // Polling, this will check the URL for a "payment" query parameter that indicates the status of the payment process.
  // If the payment is successful, it will remove the query parameter to prevent repeated actions on page refresh. 
  // prev is used to get the current search params, delete the "payment" param, and then return the updated search params object. 
  // thiss ensures that the URL is cleaned up after handling the pamyent status, preventing unintended side effects if the user refreshes the page.
 useEffect(() => {
    if (paymentStatus === "success") {  
        // Verwijderd param uit URL: refresht niet opnieuw 
        setSearchParams(prev => {
            prev.delete("payment");
            return prev;
        });
    }
}, [paymentStatus, setSearchParams]); //only runs when paymentStatus or setSearchParams changes

const axiosInstance = useTrailAxios();

  // Mutation
  const payWithStripeMutation = useMutation({
    mutationFn: async () => {
     
      if (!userId || !token) throw new Error("User is not logged in or ID/Token is missing.");

      // this will be the URL (current location) the user is redirected to after payment.
      const currentUrl = window.location.origin + window.location.pathname;     
      const response = await axiosInstance.post<PayWithStripeResponse>(
        `/payment/${userId}/create-session`,
        { ReturnUrl: currentUrl }, 
      );
      
      return response.data;
    },
    onSuccess: (data) => {
      const { url } = data;
      if (url) {
        window.location.href = url; // to payment page
      } else {
        console.error("no URL from backend.");
      }
    },
    onError: (error) => {
      console.error("Error initiating payment:", error);
      alert("Unable to initiate payment. Please try again later or contact support.");
    },
  });

  return {
    initiatePayment: payWithStripeMutation.mutate,
    isInitiatingPayment: payWithStripeMutation.isPending,
  };
};
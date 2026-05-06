import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { trailAxios } from "../api/trailApi"; 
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

  // Polling 
 useEffect(() => {
    if (paymentStatus === "success") {  
        // Verwijderd param uit URL: refresht niet opnieuw 
        setSearchParams(prev => {
            prev.delete("payment");
            return prev;
        });
    }
}, [paymentStatus, setSearchParams]); 

  // Mutation
  const payWithStripeMutation = useMutation({
    mutationFn: async () => {
     
      if (!userId || !token) throw new Error("Gebruiker is niet ingelogd of ID/Token ontbreekt.");

      const currentUrl = window.location.origin + window.location.pathname;     
      const response = await trailAxios.post<PayWithStripeResponse>(
        `/payment/${userId}/create-session`,
        { ReturnUrl: currentUrl }, 
        { 
          headers: { 
            Authorization: `Bearer ${token}` 
          } 
        }
      );
      
      return response.data;
    },
    onSuccess: (data) => {
      const { url } = data;
      if (url) {
        window.location.href = url;
      } else {
        console.error("Geen URL ontvangen van de backend.");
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
import { useEffect} from "react";
import { useSearchParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
// Pas dit pad aan als dat nodig is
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

  // Polling 
  useEffect(() => {
    // Start de timer/polling ALLEEN als we net terugkomen van een succesvolle betaling
    if (paymentStatus === "success") {
    
      // TODO: HIER KOMT STRAKS JOUW DB CALL OF `signinSilent()` LOGICA!
      const timeout = setTimeout(() => {
        searchParams.delete("payment");
        setSearchParams(searchParams, { replace: true });
        alert(
          "Verification is taking longer than expected. Please refresh the page or check your account status after a few minutes."
        );
      }, 10000);

      // Cleanup als component unmount
      return () => {
        clearTimeout(timeout);
      };
    }
  }, [paymentStatus, searchParams, setSearchParams]);

  // Mutation
  const payWithStripeMutation = useMutation({
    mutationFn: async () => {
     
      if (!userId) throw new Error("Gebruiker is niet ingelogd of ID ontbreekt.");

      const currentUrl = window.location.origin + window.location.pathname;   
      const response = await trailAxios.post<PayWithStripeResponse>(
        `/payment/${userId}/create-session`,
        { ReturnUrl: currentUrl }
      );
      
      return response.data;
    },
    onSuccess: (data) => {
      const { url } = data;
      if (url) {
        window.location.href = url; // Redirect naar Stripe Checkout
      } else {
        console.error("Geen URL ontvangen van de backend.");
      }
    },
    onError: (error) => {
      console.error("Error initiating payment:", error);
      alert("Unable to initiate payment. Please try again later or contact support.");
    },
  });

  // Return object is nu volledig foutvrij
  return {
    initiatePayment: payWithStripeMutation.mutate,
    isInitiatingPayment: payWithStripeMutation.isPending,
  };
};
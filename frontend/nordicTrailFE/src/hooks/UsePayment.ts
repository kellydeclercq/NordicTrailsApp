import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { trailAxios } from "../api/trailApi";
import { useAuthorization } from "./UseAuthorization";

interface PayWithStripeResponse {
  url: string;
}

export const usePayment = () => {
  const { user, refreshUser } = useAuthorization();
  const [searchParams, setSearchParams] = useSearchParams();

  const paymentStatus = searchParams.get("payment");
  const isVerifying = paymentStatus === "success" && user?.isPayingMember !== true;

  // Polling  
  useEffect(() => {
    if (paymentStatus === "success" && user?.isPayingMember === true) {
      searchParams.delete("payment");
      setSearchParams(searchParams, { replace: true });
      return;
    }

    if (isVerifying) {
      const interval = setInterval(() => {
        if (refreshUser) refreshUser();
      }, 2000);

      const timeout = setTimeout(() => {
        clearInterval(interval);
        searchParams.delete("payment");
        setSearchParams(searchParams, { replace: true });
        alert(
          "Verification is taking longer than expected. Please refresh the page or check your account status after a few minutes.",
        );
      }, 10000);

      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    }
  }, [paymentStatus, user?.isPayingMember, isVerifying, refreshUser, searchParams, setSearchParams]);

  // mutation  
  const payWithStripeMutation = useMutation({
    mutationFn: async () => {
      if (!user?.id) throw new Error("Gebruiker is niet ingelogd.");

      const currentUrl = window.location.origin + window.location.pathname;
      const response = await trailAxios.post<PayWithStripeResponse>(
        `/payment/${user.id}/create-session`,
        { ReturnUrl: currentUrl }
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

  // return 
  return {
    initiatePayment: payWithStripeMutation.mutate,
    isInitiatingPayment: payWithStripeMutation.isPending,
    isVerifyingPayment: isVerifying,
  };
};
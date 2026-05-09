import { CiLock } from "react-icons/ci";
import { trailAxios } from "../../api/trailApi";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { usePayment } from "../../hooks/UsePayment"; // <-- Importeer je nieuwe hook
import { useAuth } from "react-oidc-context";
import { useUserProfile } from "../../hooks/useUserProfile";

interface PremiumPaywallProps {
  trailId: number;
}

const PremiumPaywall = ({ trailId }: PremiumPaywallProps) => {
  const { user, signinRedirect } = useAuth();
  const { data, isLoading } = useUserProfile();
  const token = user?.access_token;

  //payment hook
  const { initiatePayment, isInitiatingPayment } = usePayment();

  const downloadPdfMutation = useMutation({
    mutationFn: async () => {
      const response = await trailAxios.get<Blob>(`/export/${trailId}/pdf`, {
        responseType: "blob",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    },
    onSuccess: (pdfBlob) => {
      const url = window.URL.createObjectURL(pdfBlob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `NordicTrails_Guide_${trailId}.pdf`);
      document.body.appendChild(link);
      link.click();
      if (link.parentNode) link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    },
    onError: (error) => {
      console.error("Error downloading PDF:", error);
      if (axios.isAxiosError(error) && error.response) {
        const status = error.response.status;
       if (status === 401) {
         // 401 Token is ongeldig of verlopen
         alert("Your session has expired. Please log in again.");
         signinRedirect();
       } else if (status === 403) {
         // 403: Token is geldig, maar gebruiker is geen premium member
         alert(
           "You do not have access to this premium content. Redirecting to payment...",
         );
         initiatePayment();
       } else if (status === 404) {
         alert("Unfortunately, this PDF is no longer available.");
       } else {
         alert("Something went wrong on the server. Please try again later.");
       }
      } else {
        alert(
          "Cannot connect to the server. Please check your internet connection.",
        );
      }
    },
  });

  console.log(data?.isPayingMember);

  const HandlePremiumClick = () => {
    if (!user || !data?.isPayingMember) {
      initiatePayment();
      return;
    }
    downloadPdfMutation.mutate();
  };

  //loading state
  if (isLoading) {
    return (
      <div className="relative mt-8 rounded-2xl border border-slate-800 p-8 flex items-center justify-center">
        <p className="text-slate-400 animate-pulse">Verifying your access...</p>
      </div>
    );
  }

  return (
    <div className="relative mt-8 rounded-2xl overflow-hidden border border-slate-800 w-full group">
      <img
        src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop"
        alt="Map View"
        className="absolute inset-0 w-full h-full object-cover opacity-15"
      />

      <div className="relative z-10 p-8 flex flex-col items-center justify-center text-center">
        <div className="w-12 h-12 bg-amber-600/20 text-amber-500 rounded-full flex items-center justify-center mb-4 border border-amber-600/30">
          <CiLock />
        </div>

        {data?.isPayingMember ? (
          <>
            <h3 className="text-white font-bold mb-2">
              You have access! Click to download PDF.
            </h3>
            <button
              onClick={HandlePremiumClick}
              disabled={downloadPdfMutation.isPending}
              className={`mt-4 px-6 py-3 font-bold rounded-full transition-colors shadow-lg ${
                downloadPdfMutation.isPending
                  ? "bg-slate-600 text-slate-300 cursor-not-allowed"
                  : "bg-emerald-600 hover:bg-emerald-500 text-white"
              }`}
            >
              {downloadPdfMutation.isPending
                ? "Downloading..."
                : "Download PDF Guide"}
            </button>
          </>
        ) : (
          <div>
            <h3 className="text-xl font-bold text-white mb-2">
              Unlock Detailed Topo-Map
            </h3>
            <p className="text-slate-400 text-sm max-w-md mb-6">
              Get precise coordinates, seasonal terrain alerts, and high-res
              elevation profiles for this specific route.
            </p>
            <button
              onClick={() => initiatePayment()} // <-- Aanroep via de hook
              disabled={isInitiatingPayment} // <-- Status via de hook
              className={`px-6 py-3 font-bold rounded-full transition-colors shadow-lg inline-block ${
                isInitiatingPayment
                  ? "bg-slate-600 text-slate-300 cursor-not-allowed"
                  : "bg-amber-600 hover:bg-amber-500 text-white"
              }`}
            >
              {isInitiatingPayment
                ? "Connecting to Stripe..."
                : "Unlock Full Guide for €2.99"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};;

export default PremiumPaywall;


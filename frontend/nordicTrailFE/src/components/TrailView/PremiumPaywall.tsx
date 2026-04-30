import { CiLock } from "react-icons/ci";
import { useAuthorization } from "../../hooks/UseAuthorization";
import { trailAxios } from "../../api/trailApi";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";

interface PremiumPaywallProps {
  trailId: number;
}

const PremiumPaywall = ({ trailId }: PremiumPaywallProps) => {
  const { user } = useAuthorization();


  // Geen usequery hier omdat we niet dingen willen laten zien. We willen pas iets doen als de gebruiker op de knop klikt, usequery gaat direct 
  // mutation beter dan usequery omdat we actie willen doen. ondanks de get
  // usemutation zal ook geen blob in cache vasthouden! 
  const downloadPdfMutation = useMutation({
    mutationFn: async () => {
      const response = await trailAxios.get<Blob>(`/export/${trailId}/pdf`, {
        responseType: "blob",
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

      //opkuisen van de tijdelijke link
      if (link.parentNode) {
        link.parentNode.removeChild(link);
      }
      window.URL.revokeObjectURL(url);
    },
    onError: (error) => {
      console.error("Error downloading PDF:", error);

      if (axios.isAxiosError(error) && error.response) {
        const status = error.response.status;

        //TODO test with backend
        if (status === 401 || status === 403) {
          alert(
            "Your session has expired or you do not have access to this premium content.",
          );
          PayWithStripe();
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

  const PayWithStripe = () => {
    alert("Starting Stripe Checkout flow... (not yet implemented)");
  };

  const HandlePremiumClick = () => {
    if (!user || user.payingMember !== true) {
      PayWithStripe();
      return;
    }

    // Trigger the useMutation!
    downloadPdfMutation.mutate();
  };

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

        {user?.payingMember === true ? (
          <>
            <h3 className="text-white font-bold mb-2">
              You have access! Click to download PDF.
            </h3>
            <button
              onClick={HandlePremiumClick}
              disabled={downloadPdfMutation.isPending} // Use the built-in state!
              className={`mt-4 px-6 py-3 font-bold rounded-full transition-colors shadow-lg ${
                downloadPdfMutation.isPending
                  ? "bg-slate-600 text-slate-300 cursor-not-allowed" // Styling during loading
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
              className="px-6 py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-full transition-colors shadow-lg inline-block"
              onClick={PayWithStripe}
            >
              Unlock Full Guide for €2.99
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PremiumPaywall;

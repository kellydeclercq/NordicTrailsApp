import { CiLock } from "react-icons/ci";
import { useAuthorization } from "../../hooks/UseAuthorization";
import { trailAxios } from "../../api/trailApi";

// Definieer de props (Typescript)
interface PremiumPaywallProps {
  trailId: number;
}

const PremiumPaywall = ({ trailId }: PremiumPaywallProps) => {
  const { user } = useAuthorization();

  const GetPremiumContent = async () => {
    // 1. Zorg dat de gebruiker is ingelogd én betaald heeft
    if (!user || user.payingMember !== true) {
      console.log("Start Stripe Checkout flow...");
      return;
    }

    try {
      // 2. Haal de binaire data op.
      // LET OP: backticks ` ` voor de variabele en responseType is cruciaal!
      const response = await trailAxios.get<Blob>(`/export/${trailId}/pdf`, {
        responseType: "blob",
      });

      // 3. De data IS nu al een Blob dankzij de Axios configuratie
      const pdfBlob = response.data;

      // 4. Maak een tijdelijke, lokale URL
      const url = window.URL.createObjectURL(pdfBlob);

      // 5. Maak de onzichtbare link en forceer de download
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `NordicTrails_Guide_${trailId}.pdf`);
      document.body.appendChild(link);

      link.click(); // Trigger browser download

      // 6. Ruim op om memory leaks te voorkomen
      if (link.parentNode) {
        link.parentNode.removeChild(link);
      }
      window.URL.revokeObjectURL(url);
    } catch (error: unknown) {
      // unknown ipv any (TypeScript best practice)
      console.error("Error downloading PDF:", error);
      alert("Er is iets misgegaan bij het downloaden van de PDF.");
    }
  };

  return (
    <button
      className="relative mt-8 rounded-2xl overflow-hidden border border-slate-800 hover:border-slate-700 transition-colors w-full"
      onClick={GetPremiumContent}
    >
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
          <h3 className="text-white font-bold mb-2">
            You have access! Click to download PDF.
          </h3>
        ) : (
          <div>
            <h3 className="text-xl font-bold text-white mb-2">
              Unlock Detailed Topo-Map
            </h3>
            <p className="text-slate-400 text-sm max-w-md mb-6">
              Get precise coordinates, seasonal terrain alerts, and high-res
              elevation profiles for this specific route.
            </p>
            <span className="px-6 py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-full transition-colors shadow-lg inline-block">
              Unlock Full Guide for €2.99
            </span>
          </div>
        )}
      </div>
    </button>
  );
};

export default PremiumPaywall;

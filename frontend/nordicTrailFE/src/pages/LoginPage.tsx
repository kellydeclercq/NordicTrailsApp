import React from "react";
import { Link, useNavigate } from "react-router";
// TODO LATER: import { useAuth } from "react-oidc-context";
import mountainspng from "../assets/mountains.jpg"; // Zorg dat dit pad klopt!

const LoginPage = () => {
  const navigate = useNavigate();
  // TODO LATER: const { signinRedirect } = useAuth();

  const handleLoginClick = () => {
    // TODO LATER: Vervang de onderstaande code door: signinRedirect()

    // Voor nu (om de flow te testen zonder backend):
    // We doen alsof we inloggen en sturen je terug naar de homepagina
    alert("Straks word je hier doorgestuurd naar Identity Server!");
    navigate("/");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${mountainspng})` }}
    >
      <div className="absolute inset-0 bg-neutral-950/60 backdrop-blur-sm z-0"></div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md p-8 m-4 bg-[#111316]/80 glass-panel rounded-2xl border border-white/10 shadow-2xl text-center">
        <div className="mb-8">
          <Link
            to="/"
            className="text-3xl font-extrabold tracking-tighter text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            TrailBase
          </Link>
          <p className="text-neutral-400 mt-2 font-medium tracking-tight">
            De perfecte basis voor elk avontuur.
          </p>
        </div>

        <div className="mb-8 text-xs text-neutral-300">
          Log in via ons beveiligde portaal om je routes te beheren,
          campingspots te delen en toegang te krijgen tot de community.
        </div>

        {/* Identity server login button */}
        <button
          onClick={handleLoginClick}
          className="w-full py-4 px-6 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold rounded-xl transition-all active:scale-95 flex items-center justify-center gap-3 shadow-lg shadow-emerald-500/20"
        >
          <span className="material-symbols-outlined [font-variation-settings:'FILL'_1]">
            login
          </span>
          Inloggen via TrailBase ID
        </button>
      </div>
    </div>
  );
};

export default LoginPage;

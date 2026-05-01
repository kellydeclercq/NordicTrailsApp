import React, { useEffect } from "react";
// We hebben Navigate niet meer nodig voor de OIDC flow, want OIDC regelt de redirect
import { useAuth } from "react-oidc-context";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isLoading, isAuthenticated, activeNavigator, signinRedirect } =
    useAuth();

  useEffect(() => {
    //NIET aan het laden, NIET ingelogd zijn, Identity Server redirect
    if (!isLoading && !isAuthenticated && !activeNavigator) {
      console.log("Niet ingelogd! Doorsturen naar Identity Server...");
      signinRedirect();
    }
  }, [isLoading, isAuthenticated, activeNavigator, signinRedirect]);


  if (isLoading || activeNavigator) {
    return (
      <div className="min-h-screen bg-[#0a0f1a] flex items-center justify-center">
        <div className="text-emerald-400 font-bold animate-pulse text-xl">
          Verifying access with Identity Server...
        </div>
      </div>
    );
  }

  // Als we niet ingelogd zijn, return we even niks 
  if (!isAuthenticated) {
    return null;
  }

  //ingelogd
  return <>{children}</>;
};

export default ProtectedRoute;

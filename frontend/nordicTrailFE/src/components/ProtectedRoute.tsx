import React from "react";
import { Navigate } from "react-router";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  // TODO: Hier check  later of de gebruiker is ingelogd via context
  // hardcoded om te testen
  const isAuthenticated = true;

  if (!isAuthenticated) {
    // Niet ingelogd? Stuur direct door naar de login pagina!
    return <Navigate to="/login" replace />;
  }

  // Wel ingelogd? Laat de gevraagde pagina zien (de 'children')
  return <>{children}</>;
};

export default ProtectedRoute;

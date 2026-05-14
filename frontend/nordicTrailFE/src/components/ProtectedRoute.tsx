import { useAuth } from "react-oidc-context";
import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isLoading, activeNavigator, isAuthenticated } = useAuth();
  const location = useLocation();

  // checking state
  if (isLoading || activeNavigator) {
    return (
      <div className="min-h-screen bg-[#0a0f1a] flex items-center justify-center">
        <div className="text-emerald-400 font-bold animate-pulse text-xl">
          Verifying access with Identity Server...
        </div>
      </div>
    );
  }

  // not authenticated, redirect to login page
 if (!isAuthenticated) {
  console.log(location);
    // state is used to remember where the user wanted to go, after login we can redirect them back
    // not necessary here since everything is in the protectedroute 
   // return <Navigate to="/login" state={{ from: location }} replace />; 
    return <Navigate to="/login" />; 
    //TODO checken wat het beste is
  }

  //authenticated
  return <>{children}</>;
};

export default ProtectedRoute;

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
    // state is used to remember where the user wanted to go, after login we can redirect them back 
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (isLoading || activeNavigator) {
    return (
      <div className="min-h-screen bg-[#0a0f1a] flex items-center justify-center">
        <div className="text-emerald-400 font-bold animate-pulse text-xl">
          Verifying access with Identity Server...
        </div>
      </div>
    );
  }

  //authenticated
  return <>{children}</>;
};

export default ProtectedRoute;

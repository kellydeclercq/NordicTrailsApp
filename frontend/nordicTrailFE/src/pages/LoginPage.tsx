import { Link, Navigate, useLocation } from "react-router";
import mountainspng from "../assets/mountains.jpg";
import { useAuth } from "react-oidc-context";
import  nordicTrailsLogo  from "../assets/NordicTrails.png";

const LoginPage = () => {
  const location = useLocation();
  const { signinRedirect, isAuthenticated } = useAuth();
console.log("LoginPage rendered, isAuthenticated:", isAuthenticated, "location:", location);
   const fromLoc: string = location.state?.from?.pathname
     ? `${location.state.from.pathname}${location.state.from.search || ""}`
     : "/";

  if (isAuthenticated) {
    return <Navigate to={fromLoc} replace />;
  }

  const handleRegisterClick = () => {
    // OIDC, via param oidc knows creating user is asked
    // when user signs in for the first time catalog will add user to database with basic rights
    signinRedirect({
      extraQueryParams: { action: "register" }, // made own "prompt" since IODC doenst have it
      state: fromLoc, // after registration, user will be redirected to where they wanted to go
    }); 
  };

  const from: string = location.state?.from?.pathname
    ? `${location.state.from.pathname}${location.state.from.search || ""}`
    : "/";

  const handleLoginClick = () => {
    signinRedirect({state: from}); // Start OIDC + waar je vandaan kwam
  };  

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ backgroundImage: `url(${mountainspng})` }}
    >
      <div className="absolute inset-0 bg-neutral-950/60 backdrop-blur-sm z-0"></div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md p-8 m-4 bg-[#111316]/80 glass-panel rounded-2xl border border-white/10 shadow-2xl text-center">
      <div className="mb-8">
        <Link
          to="/"
          className="flex justify-center items-center transition-colors"
        >
          <img 
            className="w-48 h-auto" // 'w-50' bestaat standaard niet in Tailwind, w-48 of w-64 wel.
            src={nordicTrailsLogo} 
            alt="NordicTrailsLogo" 
          />
        </Link>
        <p className="text-neutral-400 mt-4 font-medium tracking-tight">
          The perfect base for every adventure.
        </p>
      </div>


        <div className="mb-8 text-xs text-neutral-300">
          Log in via our secure portal to manage your routes, share camping
          spots, and access the community.
        </div>

        <div className="flex flex-col gap-4 w-full">
          <button
            onClick={handleLoginClick}
            className="w-full py-4 px-6 bg-transparent border-2 border-emerald-500 text-emerald-500 hover:bg-emerald-500/10 font-bold rounded-xl transition-all active:scale-95 flex items-center justify-center gap-3"
          >
            Login to NordicTrails
          </button>

          <button
            onClick={handleRegisterClick}
            className="w-full py-4 px-6 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold rounded-xl transition-all active:scale-95 flex items-center justify-center gap-3 shadow-lg shadow-emerald-500/20"
          >
            Join the community!
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

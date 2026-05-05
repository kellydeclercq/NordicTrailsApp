import { useAuth } from "react-oidc-context";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext"; // Pas het pad aan naar jouw werkelijke locatie
import {
  FaSignOutAlt,
  FaBookmark,
  FaCrown,
  FaUser,
  FaRoute,
  FaCampground,
  FaCheckCircle,
} from "react-icons/fa";

const AccountPage = () => {
  const { signoutRedirect } = useAuth();
  const navigate = useNavigate();

  // Haal de ingelogde user uit jouw super-context!
  const authContext = useContext(AuthContext);

  const signOut = () => {
    signoutRedirect();
  };

  // 1. Laadscherm (als React Query nog bezig is het profiel op te halen)
  if (authContext?.isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0f1a] flex items-center justify-center">
        <div className="text-[#a0f0a0] font-bold animate-pulse text-xl">
          Loading profile...
        </div>
      </div>
    );
  }

  
  const user = authContext?.user;
  if (!user) {
    return (
      <div className="min-h-screen bg-[#0a0f1a] flex items-center justify-center text-white">
        Signed out! Please sign in again.
      </div>
    );
  }

  console.log("User object in AccountPage:", user);

  return (

    <div className="min-h-screen bg-[#0a0f1a] text-slate-300 pb-20 font-sans selection:bg-[#a0f0a0] selection:text-[#052e16]">
      {/* --- HEADER & TOP KNOPPEN --- */}
      <div className="bg-[#111827] border-b border-slate-800 shadow-lg">
        <div className="max-w-7xl mx-auto p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-emerald-900/50 p-4 rounded-full border border-emerald-700">
              <FaUser className="text-4xl text-[#a0f0a0]" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">
                Welcome, {user.displayName}!
              </h1>
              {user.isAdmin && (
                <span className="inline-block mt-1 bg-red-900/50 text-red-400 text-xs font-bold px-2 py-1 rounded border border-red-700">
                  ADMINISTRATOR
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 w-full md:w-auto">
            <button
              onClick={() => navigate("/saved")}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white py-2 px-5 rounded-full transition-colors font-medium border border-slate-600"
            >
              <FaBookmark className="text-emerald-400" />
              Saved Trails
            </button>

            {!user.isPayingMember ? (
              <button
                onClick={() => navigate("/membership")} // Pas pad aan naar je echte checkout/stripe pagina
                className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-amber-950 py-2 px-5 rounded-full transition-all font-bold shadow-lg shadow-amber-900/20"
              >
                <FaCrown />
                Go Premium
              </button>
            ) : (
              <div className="flex items-center gap-2 bg-emerald-900/30 text-[#a0f0a0] py-2 px-5 rounded-full border border-emerald-800 font-medium">
                <FaCheckCircle />
                Premium Member
              </div>
            )}

            <button
              onClick={signOut}
              className="flex items-center gap-2 bg-red-900/40 hover:bg-red-800 text-red-300 py-2 px-5 rounded-full transition-colors font-medium border border-red-900"
            >
              <FaSignOutAlt />
              Sign out
            </button>
          </div>
        </div>
      </div>

      {/* --- HOOFD CONTENT GRID --- */}
      <div className="max-w-7xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8 mt-4">
        {/* LINKER KOLOM: Profiel Informatie */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-black/20 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-bold text-white mb-6 border-b border-slate-700 pb-2">
              Profile Details
            </h2>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-slate-500 uppercase font-semibold tracking-wider">
                  Email
                </p>
                <p className="text-lg font-medium text-slate-200">
                  {user.email}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500 uppercase font-semibold tracking-wider">
                  Phone
                </p>
                <p className="text-lg font-medium text-slate-200">
                  {user.phoneNumber || "No phone number added"}
                </p>
              </div>

              
            </div>
          </div>
        </div>

        {/* RECHTER KOLOM: Gemaakte Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* SECTIE: Mijn Trails */}
          <div className="bg-black/20 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-2">
              <FaRoute className="text-2xl text-[#a0f0a0]" />
              <h2 className="text-2xl font-bold text-white">
                My Created Trails
              </h2>
            </div>

            {/* TODO: Vervang dit door een map() over de data van je trail API */}
            <div className="bg-[#111827] border border-slate-700/50 border-dashed rounded-xl p-8 text-center flex flex-col items-center justify-center">
              <p className="text-slate-400 mb-4">
                You haven't created any trails yet.
              </p>
              <button
                onClick={() => navigate("/create-trail")}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-2 px-6 rounded-full transition-colors"
              >
                Create your first trail
              </button>
            </div>
          </div>

          {/* SECTIE: Mijn Campspots */}
          <div className="bg-black/20 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-2">
              <FaCampground className="text-2xl text-amber-400" />
              <h2 className="text-2xl font-bold text-white">
                My Created Campspots
              </h2>
            </div>

            {/* TODO: Vervang dit door een map() over de data van je campspot API */}
            <div className="bg-[#111827] border border-slate-700/50 border-dashed rounded-xl p-8 text-center flex flex-col items-center justify-center">
              <p className="text-slate-400 mb-4">No campspots added yet.</p>
              <button
                onClick={() => navigate("/create-campspot")} // Verander pad indien nodig
                className="bg-amber-600 hover:bg-amber-500 text-white font-medium py-2 px-6 rounded-full transition-colors"
              >
                Add a campspot
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
        
  );
};

export default AccountPage;

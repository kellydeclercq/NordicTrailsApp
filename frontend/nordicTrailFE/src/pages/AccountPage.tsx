import { useAuth } from "react-oidc-context";
import { useNavigate } from "react-router-dom";
import background from "../assets/backgroundCampingspot.jpg";
import { useUserProfile } from "../hooks/useUserProfile";
import { usePayment } from "../hooks/UsePayment";
import AccountHeader from "../components/Account/AccountHeader";
import ProfileDetails from "../components/Account/ProfileDetails";
import CreatedTrails from "../components/Account/CreatedTrails";
import CreatedCampspots from "../components/Account/CreatedCampspots";

const AccountPage = () => {
  const navigate = useNavigate();
  const { signoutRedirect, user } = useAuth();
  const { initiatePayment, isInitiatingPayment } = usePayment();

 
  const { data: userProfile, isLoading, isError } = useUserProfile();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0f1a] flex items-center justify-center">
        <div className="text-[#a0f0a0] font-bold animate-pulse text-xl">
          Loading profile...
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0a0f1a] flex flex-col items-center justify-center text-white space-y-4">
        <p className="text-xl">Signed out! Please sign in again.</p>
        <button
          onClick={() => navigate("/login")}
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-2 px-6 rounded-full transition-colors"
        >
          Go to Login
        </button>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-[#0a0f1a] flex items-center justify-center text-white">
        Something went wrong while getting your information.
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-[#0a0f1a] text-slate-300 pb-20 font-sans selection:bg-[#a0f0a0] selection:text-[#052e16] bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ backgroundImage: `url(${background})` }}
    >
      <AccountHeader
        userProfile={userProfile!}
        onSignOut={signoutRedirect}
        onPayment={initiatePayment}
        isInitiatingPayment={isInitiatingPayment}
      />

      <div className="max-w-7xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8 mt-4 ">
        <div className="lg:col-span-1 space-y-6 bg-black/80 rounded-2xl">
          <ProfileDetails userProfile={userProfile!} />
        </div>

        <div className="lg:col-span-2 space-y-8 ">
          <CreatedTrails />
          <CreatedCampspots />
        </div>
      </div>
    </div>
  );
};

export default AccountPage;

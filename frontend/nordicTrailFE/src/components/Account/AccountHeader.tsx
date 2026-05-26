// src/components/Account/AccountHeader.tsx
import { useNavigate } from "react-router-dom";
import {
  FaSignOutAlt,
  FaBookmark,
  FaCrown,
  FaUser,
  FaCheckCircle,
} from "react-icons/fa";
import type { UserProfileData } from "../../types/User";

interface AccountHeaderProps {
  userProfile: UserProfileData;
  onSignOut: () => void; 
  onPayment: () => void;
  isInitiatingPayment: boolean;
}

const AccountHeader = ({
  userProfile,
  onSignOut,
  onPayment,
  isInitiatingPayment,
}: AccountHeaderProps) => {
  const navigate = useNavigate();

  return (
    <div className="border-b pt-28 border-slate-800 shadow-lg bg-slate-950/60">
      <div className="max-w-7xl mx-auto md:p-7 flex flex-col md:flex-row justify-between items-center">
      
        <div className="flex items-center gap-4">
          <div className="bg-emerald-900/50 p-3 rounded-full border border-emerald-700">
            <FaUser className="text-4xl text-[#a0f0a0]" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Welcome {userProfile?.displayName}!
            </h1>
            {userProfile?.isAdmin && (
              <span className="inline-block mt-1 bg-red-900/50 text-red-400 text-xs font-bold px-2 py-1 rounded border border-red-700">
                ADMINISTRATOR
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 w-full md:w-auto mt-4 md:mt-0">
          <button
            onClick={() => navigate("/saved")}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white py-2 px-5 rounded-full transition-colors font-medium border border-slate-600"
          >
            <FaBookmark className="text-emerald-400" />
            Saved Trails
          </button>

          {!userProfile?.isPayingMember ? (
            <button
              onClick={onPayment}
              disabled={isInitiatingPayment}
              className={`flex items-center gap-2 bg-linear-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-amber-950 py-2 px-5 rounded-full transition-all font-bold shadow-lg shadow-amber-900/20 ${
                isInitiatingPayment ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              <FaCrown className={isInitiatingPayment ? "animate-spin" : ""} />
              {isInitiatingPayment ? "Redirecting..." : "Go Premium"}
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-emerald-900/30 text-[#a0f0a0] py-2 px-5 rounded-full border border-emerald-800 font-medium">
              <FaCheckCircle />
              Premium Member
            </div>
          )}

          <button
            onClick={onSignOut}
            className="flex items-center gap-2 bg-red-900/40 hover:bg-red-800 text-red-300 py-2 px-5 rounded-full transition-colors font-medium border border-red-900"
          >
            <FaSignOutAlt />
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountHeader;

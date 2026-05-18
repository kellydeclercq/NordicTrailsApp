import { useAuth } from "react-oidc-context";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useFormik } from "formik";
import background from "../assets/backgroundCampingspot.jpg";


import {
  FaSignOutAlt,
  FaBookmark,
  FaCrown,
  FaUser,
  FaRoute,
  FaCampground,
  FaCheckCircle,
  FaPencilAlt,
  FaTimes,
  FaSave,
} from "react-icons/fa";
import { useUserProfile } from "../hooks/useUserProfile";
import {
  ProfileSchema,
  useUpdateProfileMutation,
} from "../hooks/useUpdateProfileMutation";
import { usePayment } from "../hooks/UsePayment";
import { useGetCreatedCampingspots, useGetCreatedTrails } from "../hooks/useCreated";
import TrailSmallDetails from "../components/TrailView/TrailSmallDetails";
import CampingCard from "../components/TrailView/CampingCard";
import SkeletonCard from "../components/SkeletonCard";

;

const AccountPage = () => {
  const { data: crTrails, isLoading: isloadingTr } = useGetCreatedTrails();
  const { data: crCampingSpots, isLoading: isloadingCp } =
    useGetCreatedCampingspots();

  const { signoutRedirect, user } = useAuth();
  const { data, isLoading, isError } = useUserProfile();

  const { initiatePayment, isInitiatingPayment } = usePayment();

  const [editingField, setEditingField] = useState<"name" | "phone" | null>(
    null,
  );

  const updateProfileMutation = useUpdateProfileMutation(() => {
    setEditingField(null);
  });

  const navigate = useNavigate();

  const formik = useFormik({
    enableReinitialize: true, //update na data ontvangst
    initialValues: {
      displayName: data?.displayName || "",
      phoneNumber: data?.phoneNumber || "",
    },
    validationSchema: ProfileSchema,
    onSubmit: (values) => {
      updateProfileMutation.mutate({
        displayName: values.displayName,
        phoneNumber: values.phoneNumber,
      });
    },
  });

  const signOut = () => {
    signoutRedirect();
  };

  


  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0f1a] flex items-center justify-center">
        <div className="text-[#a0f0a0] font-bold animate-pulse text-xl">
          Loading profile...
        </div>
      </div>
    );
  }

  //normally you wont need this because of protectedroute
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

  console.log(crTrails);
  console.log(crCampingSpots);

  return (
    <div
      className="min-h-screen bg-[#0a0f1a] text-slate-300 pb-20 font-sans selection:bg-[#a0f0a0] selection:text-[#052e16] bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="border-b pt-28 border-slate-800 shadow-lg bg-slate-950/60">
        <div className="max-w-7xl mx-auto md:p-7 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="bg-emerald-900/50 p-3 rounded-full border border-emerald-700">
              <FaUser className="text-4xl text-[#a0f0a0]" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">
                Welcome {data?.displayName}!
              </h1>
              {data?.isAdmin && (
                <span className="inline-block mt-1 bg-red-900/50 text-red-400 text-xs font-bold px-2 py-1 rounded border border-red-700">
                  ADMINISTRATOR
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 w-full md:w-auto ">
            <button
              onClick={() => navigate("/saved")}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white py-2 px-5 rounded-full transition-colors font-medium border border-slate-600"
            >
              <FaBookmark className="text-emerald-400" />
              Saved Trails
            </button>

            {!data?.isPayingMember ? (
              <button
                onClick={() => initiatePayment()}
                disabled={isInitiatingPayment}
                className={`flex items-center gap-2 bg-linear-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-amber-950 py-2 px-5 rounded-full transition-all font-bold shadow-lg shadow-amber-900/20 ${
                  isInitiatingPayment ? "opacity-70 cursor-not-allowed" : ""
                }`}
              >
                <FaCrown
                  className={isInitiatingPayment ? "animate-spin" : ""}
                />
                {isInitiatingPayment ? "Redirecting..." : "Go Premium"}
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

      <div className="max-w-7xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8 mt-4 ">
        {/* Profiel  */}
        <div className="lg:col-span-1 space-y-6  bg-black/80 rounded-2xl">
          <div className="bg-black/20  rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-bold text-white mb-6 pb-2 border-[#a0f0a0]/50 pt-0.5 border text-center rounded-full">
              Profile Details
            </h2>

            {updateProfileMutation.isError && (
              <div className="mb-6 p-3 bg-red-900/40 border border-red-500 rounded-xl text-red-200 text-sm flex items-start gap-2">
                <span className="text-red-500 font-bold mt-0.5">!</span>
                <p>
                  {updateProfileMutation.error &&
                  updateProfileMutation.error.response?.status === 400
                    ? "Please check your input. One or more values are invalid."
                    : "Something went wrong while saving your profile."}
                </p>
              </div>
            )}

            <form onSubmit={formik.handleSubmit} className="space-y-6">
              <div>
                <p className="text-sm text-slate-500 uppercase font-semibold tracking-wider mb-1">
                  Username
                </p>
                <div className="flex items-center gap-3">
                  {editingField === "name" ? (
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          {...formik.getFieldProps("displayName")}
                          className="bg-slate-800 text-white border border-emerald-500 rounded px-3 py-1 w-full focus:outline-hidden"
                          autoFocus
                        />
                        <button
                          type="submit"
                          disabled={
                            updateProfileMutation.isPending || !formik.isValid
                          }
                          className="text-emerald-400 hover:text-emerald-300 p-2 bg-emerald-900/30 rounded"
                        >
                          <FaSave />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            formik.resetForm();
                            setEditingField(null);
                          }}
                          className="text-red-400 hover:text-red-300 p-2 bg-red-900/30 rounded"
                        >
                          <FaTimes />
                        </button>
                      </div>
                      {formik.touched.displayName &&
                      formik.errors.displayName ? (
                        <div className="text-red-500 text-xs mt-1">
                          {formik.errors.displayName as string}
                        </div>
                      ) : null}
                    </div>
                  ) : (
                    <>
                      <p className="text-lg font-medium text-slate-200">
                        {data?.displayName || "Choose username"}
                      </p>
                      <button
                        type="button"
                        onClick={() => setEditingField("name")}
                        className="text-slate-400 hover:text-emerald-400 p-2"
                      >
                        <FaPencilAlt />
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div>
                <p className="text-sm text-slate-500 uppercase font-semibold tracking-wider mb-1">
                  Phone
                </p>
                <div className="flex items-center gap-3">
                  {editingField === "phone" ? (
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          {...formik.getFieldProps("phoneNumber")}
                          className="bg-slate-800 text-white border border-emerald-500 rounded px-3 py-1 w-full focus:outline-hidden"
                          autoFocus
                        />
                        <button
                          type="submit"
                          disabled={
                            updateProfileMutation.isPending || !formik.isValid
                          }
                          className="text-emerald-400 hover:text-emerald-300 p-2 bg-emerald-900/30 rounded"
                        >
                          <FaSave />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            formik.resetForm();
                            setEditingField(null);
                          }}
                          className="text-red-400 hover:text-red-300 p-2 bg-red-900/30 rounded"
                        >
                          <FaTimes />
                        </button>
                      </div>
                      {formik.touched.phoneNumber &&
                      formik.errors.phoneNumber ? (
                        <div className="text-red-500 text-xs mt-1">
                          {formik.errors.phoneNumber as string}
                        </div>
                      ) : null}
                    </div>
                  ) : (
                    <>
                      <p className="text-lg font-medium text-slate-200">
                        {data?.phoneNumber || "No phone number added"}
                      </p>
                      <button
                        type="button"
                        onClick={() => setEditingField("phone")}
                        className="text-slate-400 hover:text-emerald-400 p-2"
                      >
                        <FaPencilAlt />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8 ">
          {/* --- CREATED TRAILS --- */}
          <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-2">
              <FaRoute className="text-2xl text-[#a0f0a0]" />
              <h2 className="text-2xl font-bold text-white">
                My Created Trails
              </h2>
            </div>

            {isloadingTr &&
              Array.from({ length: 4 }).map((_, index) => (
                <SkeletonCard key={`fetching-tr-${index}`} />
              ))}

            {!crTrails || crTrails.length === 0 ? (
              <div className="bg-[#111827]/80 border border-slate-700/50 border-dashed rounded-xl p-8 text-center flex flex-col items-center justify-center">
                <p className="text-slate-400 mb-4">
                  You haven't created any trails yet.
                </p>
                <button
                  onClick={() => navigate("/upload")}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-2 px-6 rounded-full transition-colors"
                >
                  Create your first trail
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 max-h-120 overflow-y-auto pr-2 custom-scrollbar [&::-webkit-scrollbar]:w-2.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-emerald-900 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-emerald-700">
                {crTrails.map((tr) => (
                  <TrailSmallDetails key={tr.trailId} {...tr} />
                ))}
              </div>
            )}
          </div>

          {/* --- CREATED CAMPSPOTS --- */}
          <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-2">
              <FaCampground className="text-2xl text-amber-400" />
              <h2 className="text-2xl font-bold text-white">
                My Created Campspots
              </h2>
            </div>

            {isloadingCp &&
              Array.from({ length: 4 }).map((_, index) => (
                <SkeletonCard key={`fetching-cp-${index}`} />
              ))}

            {!crCampingSpots || crCampingSpots.length === 0 ? (
              <div className="bg-[#111827]/80 border border-slate-700/50 border-dashed rounded-xl p-8 text-center flex flex-col items-center justify-center">
                <p className="text-slate-400 mb-4">
                  You haven't created any camping spots yet.
                </p>
                <button
                  onClick={() => navigate("/trails")}
                  className="bg-amber-600 hover:bg-amber-500 text-white font-medium py-2 px-6 rounded-full transition-colors"
                >
                  Explore trails to add one
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 max-h-120 overflow-y-auto pr-2 custom-scrollbar [&::-webkit-scrollbar]:w-2.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-emerald-900 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-emerald-700">
                {crCampingSpots.map((cp) => (
                  <CampingCard key={cp.campingSpotId} camping={cp} onClick={() => navigate(`/campings/${cp.campingSpotId}`)} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;

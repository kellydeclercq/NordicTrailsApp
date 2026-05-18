import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { isAxiosError } from "axios";
import {
  FaPencilAlt,
  FaTimes,
  FaSave,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { GiCampingTent, GiCaravan } from "react-icons/gi";
import ImageGallery from "react-image-gallery";
import "../../node_modules/react-image-gallery/styles/image-gallery.css";

import {
  useGetCampingSpotById,
  useDeleteCampingSpot,
  useEditCampingSpotForm, 
} from "../hooks/useCampingSpots";
import { useUserProfile } from "../hooks/useUserProfile";

const url = import.meta.env.VITE_BLOB_IMAGES_URL;

const CampingSpotDetailPage = () => {
  const { campingSpotId } = useParams();
  const navigate = useNavigate();
  const { data: userProfile } = useUserProfile();

  const [editingField, setEditingField] = useState<
    "name" | "description" | null
  >(null);


  const {
    data: campSpot,
    isLoading,
    isError,
    error,
  } = useGetCampingSpotById(campingSpotId);
  const canEdit =
    userProfile?.userId === campSpot?.createdByUserId || userProfile?.isAdmin;

  const deleteSpotMutation = useDeleteCampingSpot(campingSpotId);
  const { formik, isSaving } = useEditCampingSpotForm(
    campingSpotId,
    campSpot,
    () => setEditingField(null),
  );

  // Handler voor verwijderen
  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this camping spot?")) {
      deleteSpotMutation.mutate(undefined, {
        onSuccess: () => {
          navigate("/trails"); // Navigeer weg na succesvol verwijderen
        },
        onError: (err) => {
          if (isAxiosError(err) && err.response?.status === 401) {
            alert("You don't have permission to delete this spot.");
          } else {
            alert("Could not delete the camping spot.");
          }
        },
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0f1a] flex items-center justify-center">
        <div className="text-[#a0f0a0] font-bold animate-pulse text-xl">
          Loading campingspot...
        </div>
      </div>
    );
  }

  if (isError) {
    let errorMessage =
      "Could not load the camping spot due to an unknown error.";
    if (isAxiosError(error) && error.response) {
      const status = error.response.status;
      const backendMessage: string = error.response.data;

      if (status === 404) errorMessage = backendMessage;
      else if (status === 401 || status === 403)
        errorMessage = "You do not have permission to view this camping spot.";
      else if (status === 500)
        errorMessage =
          "Oops! Something went wrong on the server. Please try again later.";
    } else if (isAxiosError(error) && !error.response) {
      errorMessage =
        "Network error: Could not reach the server. Please check your internet connection.";
    }

    return (
      <div className="min-h-screen bg-[#0a0f1a] flex flex-col items-center justify-center p-8 font-sans">
        <div className="bg-red-950/30 border border-red-900 rounded-2xl p-8 text-center max-w-lg shadow-2xl">
          <h2 className="text-red-400 text-2xl font-bold mb-4">
            Error Loading Spot
          </h2>
          <p className="text-red-300 text-lg leading-relaxed mb-6">
            {errorMessage}
          </p>
          <button
            onClick={() => navigate(-1)}
            className="bg-red-900/50 hover:bg-red-800 text-white font-medium py-2 px-6 rounded-xl transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!campSpot) return null;

  const headerImageUrl =
    campSpot.photoIds?.length > 0
      ? `${url}/${campSpot.photoIds[0]}`
      : "https://placehold.net/600x400.png";

  const galleryImages =
    campSpot.photoIds?.map((id) => ({
      original: `${url}/${id}`,
      thumbnail: `${url}/${id}`,
    })) || [];

  return (
    <div className="min-h-screen bg-[#0a0f1a] pb-20 font-sans selection:bg-[#a0f0a0] selection:text-[#052e16]">
      {/* HEADER SECTION */}
      <div className="relative w-full h-[50vh] min-h-100">
        <img
          src={headerImageUrl}
          alt={campSpot.name}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-80"
        />
        <div className="absolute bottom-0 left-0 w-full p-4 md:p-8 max-w-7xl mx-auto flex items-end">
          {editingField === "name" ? (
            <div className="w-full max-w-3xl bg-black/60 p-4 rounded-2xl backdrop-blur-md border border-slate-700/50">
              <div className="flex items-center gap-3">
                {/* Nu Formik validatie gekoppeld is, kun je ook errors tonen als je wilt! */}
                <div className="w-full">
                  <input
                    type="text"
                    {...formik.getFieldProps("name")}
                    className="bg-transparent text-white text-3xl md:text-5xl font-extrabold border-b-2 border-emerald-500 px-2 py-1 w-full focus:outline-none"
                    autoFocus
                  />
                  {formik.touched.name && formik.errors.name && (
                    <div className="text-red-400 text-sm mt-1">
                      {formik.errors.name as string}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => formik.handleSubmit()}
                  disabled={isSaving || !formik.isValid} // Gebruik isSaving ipv mutatie
                  className="text-emerald-400 hover:text-emerald-300 p-3 bg-emerald-900/50 rounded-xl transition-colors text-xl"
                >
                  <FaSave />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    formik.resetForm();
                    setEditingField(null);
                  }}
                  className="text-red-400 hover:text-red-300 p-3 bg-red-900/50 rounded-xl transition-colors text-xl"
                >
                  <FaTimes />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-4 group">
              <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight drop-shadow-lg">
                {campSpot.name}
              </h1>
              {canEdit && (
                <button
                  onClick={() => setEditingField("name")}
                  className="text-slate-300 hover:text-emerald-400 p-3 bg-black/30 hover:bg-black/60 rounded-full opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all backdrop-blur-sm"
                >
                  <FaPencilAlt className="text-xl" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8 mt-4">
        <div className="lg:col-span-2 space-y-8">
          <div className="flex flex-wrap gap-4">
            <div className="bg-[#111827] border border-slate-800 rounded-xl py-3 px-5 flex items-center gap-3">
              {campSpot.campingType === "Tent" ? (
                <GiCampingTent className="text-emerald-400 text-2xl" />
              ) : (
                <GiCaravan className="text-emerald-400 text-2xl" />
              )}
              <div>
                <p className="text-slate-400 text-xs uppercase tracking-wider font-bold">
                  Type
                </p>
                <p className="text-white font-medium">{campSpot.campingType}</p>
              </div>
            </div>

            {campSpot.telephoneNumberCamping && (
              <div className="bg-[#111827] border border-slate-800 rounded-xl py-3 px-5 flex items-center gap-3">
                <FaPhoneAlt className="text-emerald-400 text-xl" />
                <div>
                  <p className="text-slate-400 text-xs uppercase tracking-wider font-bold">
                    Contact
                  </p>
                  <p className="text-white font-medium">
                    {campSpot.telephoneNumberCamping}
                  </p>
                </div>
              </div>
            )}
          </div>

          {galleryImages.length > 1 && (
            <div className="rounded-2xl overflow-hidden border border-slate-800 shadow-xl bg-black/15 [&_.image-gallery-image]:h-100 [&_.image-gallery-image]:w-full [&_.image-gallery-image]:object-cover">
              <ImageGallery
                items={galleryImages}
                showPlayButton={false}
                showFullscreenButton={true}
              />
            </div>
          )}

          <div>
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-2xl font-bold text-white">About this spot</h2>
              {canEdit && editingField !== "description" && (
                <button
                  onClick={() => setEditingField("description")}
                  className="text-slate-400 hover:text-emerald-400 p-2 bg-slate-800/50 hover:bg-slate-700 rounded-full transition-colors"
                >
                  <FaPencilAlt />
                </button>
              )}
            </div>

            {editingField === "description" ? (
              <div className="space-y-3 bg-slate-900/50 p-4 rounded-xl border border-slate-700">
                <textarea
                  {...formik.getFieldProps("description")}
                  rows={6}
                  className="bg-slate-800 text-white border border-emerald-500/50 focus:border-emerald-500 rounded-lg px-4 py-3 w-full focus:outline-none leading-relaxed resize-y"
                  autoFocus
                />
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => formik.handleSubmit()}
                    disabled={isSaving}
                    className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-2 px-5 rounded-lg transition-colors"
                  >
                    <FaSave />{" "}
                    {isSaving ? "Saving..." : "Save"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      formik.resetForm();
                      setEditingField(null);
                    }}
                    className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white font-medium py-2 px-5 rounded-lg transition-colors"
                  >
                    <FaTimes /> Cancel
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">
                {campSpot.description}
              </p>
            )}
          </div>
        </div>

        {/* SIDEBAR */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
              <span className="text-emerald-400">
                <FaMapMarkerAlt />
              </span>{" "}
              Location Details
            </h3>
            <div className="space-y-4">
              {campSpot.addressStreet ? (
                <div>
                  <p className="text-slate-400 text-sm">Address</p>
                  <p className="text-white font-medium">
                    {campSpot.addressStreet} {campSpot.addressHouseNumber}{" "}
                    <br />
                    {campSpot.addressPostalCode}
                  </p>
                </div>
              ) : (
                <p className="text-slate-500 italic text-sm">
                  No exact address provided.
                </p>
              )}
              <div className="pt-4 border-t border-slate-800">
                <p className="text-slate-400 text-sm">Coordinates</p>
                <p className="text-white font-mono text-sm mt-1 bg-slate-900 py-1 px-3 rounded-lg inline-block">
                  {campSpot.latitude.toFixed(5)},{" "}
                  {campSpot.longitude.toFixed(5)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* DELETE BUTTON */}
        <div className="lg:col-span-3 flex justify-center mt-12 border-t border-slate-800/50 pt-8">
          {canEdit && (
            <button
              className="bg-red-900/80 hover:bg-red-600 text-red-200 hover:text-white font-medium border border-red-800 hover:border-red-500 transition-colors duration-300 py-3 px-12 rounded-full shadow-lg active:scale-95 disabled:opacity-50"
              onClick={handleDelete}
              disabled={deleteSpotMutation.isPending}
            >
              {deleteSpotMutation.isPending
                ? "Deleting..."
                : "Delete Camping Spot"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};;

export default CampingSpotDetailPage;

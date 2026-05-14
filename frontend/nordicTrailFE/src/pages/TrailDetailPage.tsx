import { useParams } from "react-router-dom";
import { useState } from "react";
import { useFormik } from "formik";
import { BiSolidUpArrow, BiSolidDownArrow } from "react-icons/bi";
import { IoMdAddCircleOutline, IoMdCheckmarkCircle } from "react-icons/io";
import { FaPencilAlt, FaTimes, FaSave } from "react-icons/fa"; // Toegevoegd voor edit modus
import ImageGallery from "react-image-gallery";
import "../../node_modules/react-image-gallery/styles/image-gallery.css";

import TrailStats from "../components/TrailView/TrailStats";
import TrailSidebar from "../components/TrailView/TrailSidebar";
import WeatherComponent from "../components/TrailView/WeatherComponent";

import { useSavedTrails } from "../hooks/UseSavedTrails";
import { useDeleteTrail } from "../hooks/useDeleteTrail";
import { useTrailDetails } from "../hooks/UseTrailDetails"; 
import { useUserProfile } from "../hooks/useUserProfile";
import { UpdateTrailScheme, useUpdateTrailMutation } from "../hooks/useUpdateTrailMutation";
// Let op: Je moet deze hook nog aanmaken analoog aan useUpdateProfileMutation


const TrailDetailPage = () => {
  const { trailId } = useParams();
  const trailIdNum = Number(trailId);
  const [isExpanded, setIsExpanded] = useState(false);
  
  // State om bij te houden welk veld we editen
  const [editingField, setEditingField] = useState<"title" | "description" | null>(null);

  // Auth & Actie hooks
  const { isSaved, toggleSaved } = useSavedTrails();
  const { handleDeleteClick, isDeleting } = useDeleteTrail();
  const { data: userProfile } = useUserProfile(); 

  const saved = isSaved(trailIdNum);

  const {
    trail,
    isLoading: isTrailLoading,
    isError,
    errorMessage,
    headerImageUrl,
    galleryImages,
    estimatedHours,
    estimatedMinutes,
    isLongText,
  } = useTrailDetails(trailId);

  // Mogen we editen? 
  const canEdit = userProfile?.userId === trail?.createdByUserId || userProfile?.isAdmin;

  // De mutatie hook (sluit het edit-venster als het succesvol is opgeslagen)
  const updateTrailMutation = useUpdateTrailMutation(() => {
    setEditingField(null);
  });

  // Formik opzet voor de Trail
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      title: trail?.title || "",
      description: trail?.shortDescription || "",
    },
    validationSchema: UpdateTrailScheme,
    onSubmit: (values) => {
      updateTrailMutation.mutate({
        trailId: trailIdNum,
        title: values.title,
        description: values.description,
      });
    },
  });

  if (isTrailLoading) {
    return (
      <div className="min-h-screen bg-[#0a0f1a] flex items-center justify-center">
        <div className="text-[#a0f0a0] font-bold animate-pulse text-xl">
          Loading adventure...
        </div>
      </div>
    );
  }

  if (isError || !trail) {
    return (
      <div className="min-h-screen bg-[#0a0f1a] flex flex-col items-center justify-center p-8 font-sans">
        <div className="bg-red-950/30 border border-red-900 rounded-2xl p-8 text-center max-w-lg shadow-2xl">
          <p className="text-red-300 text-lg leading-relaxed mb-8">
            {errorMessage}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0f1a] pb-20 font-sans selection:bg-[#a0f0a0] selection:text-[#052e16]">
      {/* HEADER MET EDITABLE TITEL */}
      <div className="relative w-full h-[60vh] min-h-75">
        <img
          src={headerImageUrl}
          alt={trail.title}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#0a0f1a] via-[#0a0f1a]/60 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-4 md:p-8 max-w-7xl mx-auto flex items-end">
          
          {editingField === "title" ? (
            <div className="w-full max-w-3xl bg-black/60 p-4 rounded-2xl backdrop-blur-md border border-slate-700/50">
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  {...formik.getFieldProps("title")}
                  className="bg-transparent text-white text-3xl md:text-5xl font-extrabold border-b-2 border-emerald-500 px-2 py-1 w-full focus:outline-none"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => formik.handleSubmit()}
                  disabled={updateTrailMutation.isPending || !formik.isValid}
                  className="text-emerald-400 hover:text-emerald-300 p-3 bg-emerald-900/50 hover:bg-emerald-800/60 rounded-xl transition-colors text-xl"
                >
                  <FaSave />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    formik.resetForm();
                    setEditingField(null);
                  }}
                  className="text-red-400 hover:text-red-300 p-3 bg-red-900/50 hover:bg-red-800/60 rounded-xl transition-colors text-xl"
                >
                  <FaTimes />
                </button>
              </div>
              {formik.touched.title && formik.errors.title && (
                <div className="text-red-400 text-sm mt-2 px-2 font-medium">
                  {formik.errors.title as string}
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-4 group">
              <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight drop-shadow-lg">
                {trail.title}
              </h1>
              {canEdit && (
                <button
                  onClick={() => setEditingField("title")}
                  className="text-slate-300 hover:text-emerald-400 p-3 bg-black/30 hover:bg-black/60 rounded-full opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all backdrop-blur-sm"
                  title="Edit Title"
                >
                  <FaPencilAlt className="text-xl" />
                </button>
              )}
            </div>
          )}

        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <TrailStats
            distance={trail.distanceInKm}
            difficulty={trail.difficulty}
            estimatedHours={estimatedHours}
            estimatedMinutes={estimatedMinutes}
            gpxBlobName={trail.gpxBlobName}
          />

          {trail.weatherStats ? (
            <WeatherComponent weather={trail.weatherStats} location={trail.startingPointLocation} />
          ) : (
            <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 flex justify-center h-48 items-center">
              <span className="text-slate-500 animate-pulse text-sm">
                Locating weather data...
              </span>
            </div>
          )}

          {galleryImages.length > 0 && (
            <div className="rounded-2xl overflow-hidden border border-slate-800 shadow-xl bg-black/15 [&_.image-gallery-image]:h-112.5 [&_.image-gallery-image]:w-full [&_.image-gallery-image]:object-cover">
              <ImageGallery items={galleryImages} showPlayButton={false} showFullscreenButton={true} showThumbnails={true} thumbnailPosition="bottom" />
            </div>
          )}

          {/* SUMMARY MET EDITABLE DESCRIPTION */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-2xl font-bold text-white">Summary</h2>
              {canEdit && editingField !== "description" && (
                <button
                  onClick={() => setEditingField("description")}
                  className="text-slate-400 hover:text-emerald-400 p-2 bg-slate-800/50 hover:bg-slate-700 rounded-full transition-colors"
                  title="Edit Summary"
                >
                  <FaPencilAlt />
                </button>
              )}
            </div>

            <div>
              {editingField === "description" ? (
                <div className="space-y-3 bg-slate-900/50 p-4 rounded-xl border border-slate-700">
                  <textarea
                    {...formik.getFieldProps("description")}
                    rows={6}
                    className="bg-slate-800 text-white border border-emerald-500/50 focus:border-emerald-500 rounded-lg px-4 py-3 w-full focus:outline-none leading-relaxed resize-y"
                    autoFocus
                  />
                  {formik.touched.description && formik.errors.description && (
                    <div className="text-red-400 text-sm">
                      {formik.errors.description as string}
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => formik.handleSubmit()}
                      disabled={updateTrailMutation.isPending || !formik.isValid}
                      className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-800 disabled:opacity-50 text-white font-medium py-2 px-5 rounded-lg transition-colors"
                    >
                      <FaSave /> {updateTrailMutation.isPending ? "Saving..." : "Save Summary"}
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
                <>
                  <p className={`text-slate-300 leading-relaxed transition-all duration-300 ${isExpanded ? "" : "line-clamp-5"}`}>
                    {trail.shortDescription}
                  </p>
                  {isLongText && (
                    <button
                      onClick={() => setIsExpanded(!isExpanded)}
                      className="mt-2 text-emerald-400 hover:text-emerald-300 font-medium text-sm transition-colors focus:outline-none flex items-center gap-1"
                    >
                      {isExpanded ? <BiSolidUpArrow /> : <BiSolidDownArrow />}
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-8">
          <TrailSidebar campingSpots={trail.campingSpots} reviews={trail.reviews} trailId={trail.trailId} />
        </div>

        <div className="lg:col-span-3 flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <button
            className="bg-green-600 font-medium transition-colors duration-300 py-3 px-8 rounded-full text-center text-white shadow-lg hover:shadow-green-700/30 active:scale-95 flex-1 max-w-sm"
            onClick={() => toggleSaved(trail)}
          >
            {saved ? (
              <div className="flex items-center justify-center gap-2">
                <IoMdCheckmarkCircle className="text-[#a0f0a0] text-lg drop-shadow-md scale-110 transition-transform" />
                <span>Saved!</span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <IoMdAddCircleOutline className="text-white hover:text-[#a0f0a0] text-lg transition-colors" />
                <span>Save trail!</span>
              </div>
            )}
          </button>
          
          {canEdit && (
            <button
              className={`bg-red-600 font-medium transition-colors duration-300 py-3 px-8 rounded-full text-center text-white shadow-lg hover:shadow-red-700/30 active:scale-95 flex-1 max-w-sm ${
                isDeleting ? "opacity-50 cursor-not-allowed" : ""
              }`}
              onClick={() => handleDeleteClick(trail.trailId)}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete trail"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrailDetailPage;
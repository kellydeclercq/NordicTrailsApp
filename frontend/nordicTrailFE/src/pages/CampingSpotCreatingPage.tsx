// src/pages/CampingSpotCreatingPage.tsx
import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useFormik } from "formik";
import { isAxiosError } from "axios";
import {
  HiOutlineLightningBolt,
  HiOutlinePlus,
  HiOutlineSearch,
} from "react-icons/hi";

import {
  useGetCampingSpots,
  useCreateCampingSpot,
  useLinkCampingSpot,
} from "../hooks/useCampingSpots";

import {
  CampingSpotSchema,
  type CampingSpotFormValues,
  type CampingSpotResponse,
} from "../types/campingSpot";
import CampingBasicInfoSection from "../components/UploadCampspot/CampingBasicInfoSection";
import CampingLocationSection from "../components/UploadCampspot/CampingLocationSection";
import PhotoUploadSection from "../components/UploadTrail/PhotoUploadSection";
import CampingCard from "../components/TrailView/CampingCard";
import background from "../assets/backgroundCampingspot.jpg";

const CampingSpotCreatingPage = () => {
  const navigate = useNavigate();
  const { trailId } = useParams();

  const [mode, setMode] = useState<"create" | "select">("create");
  const [selectedSpotId, setSelectedSpotId] = useState<number | null>(null);

  // hooks
  const { data: existingSpots, isLoading: isLoadingSpots } = useGetCampingSpots(
    mode === "select",
  );
  const createSpotMutation = useCreateCampingSpot(trailId);
  const linkSpotMutation = useLinkCampingSpot(trailId);

  // Formik 
  const formik = useFormik<CampingSpotFormValues>({
    initialValues: {
      name: "",
      description: "",
      addressStreet: "",
      addressHouseNumber: "",
      addressPostalCode: "",
      telephoneNumberCamping: "",
      latitude: "",
      longitude: "",
      campingType: "Tent",
      pictures: [],
    },
    validationSchema: CampingSpotSchema,
    onSubmit: (values) => {
      const formData = new FormData();
      formData.append("Name", values.name);
      formData.append("Description", values.description);
      formData.append("Latitude", values.latitude.toString());
      formData.append("Longitude", values.longitude.toString());
      formData.append("CampingType", values.campingType);

      if (values.addressStreet)
        formData.append("AddressStreet", values.addressStreet);
      if (values.addressHouseNumber)
        formData.append("AddressHouseNumber", values.addressHouseNumber);
      if (values.addressPostalCode)
        formData.append("AddressPostalCode", values.addressPostalCode);
      if (values.telephoneNumberCamping)
        formData.append(
          "TelephoneNumberCamping",
          values.telephoneNumberCamping,
        );

      values.pictures.forEach((pic) => formData.append("Pictures", pic));

      createSpotMutation.mutate(formData, {
        onSuccess: (response) => {
          navigate(`/campings/${response.data.campingSpotId}`);
        },
        onError: (error) => {
          if (isAxiosError(error) && error.response) {
            const status = error.response.status;
            const backendMessage = error.response.data;

              if (status === 400) {
                const errorMessage =
                  typeof backendMessage === "string"
                    ? backendMessage
                    : "Invalid data provided. Please check your input and try again.";
                alert(`Error: ${errorMessage}`);
              } else if (status === 401 || status === 403) {
                alert("You do not have permission to create a camping spot.");
              } else if (status === 500) {
                alert(
                  "Oops! Something went wrong on the server. Please try again later.",
                );
              } else {
                alert(
                  "Could not create the camping spot due to an unknown error.",
                );
              }
          } else {
            alert(
              "Network error: Could not reach the server. Please check your internet connection.",
            );
          }
        },
      });
    },
  });

  // Handler voor het linken van een spot
  const handleLinkSpot = () => {
    if (!selectedSpotId) return;

    linkSpotMutation.mutate(selectedSpotId, {
      onSuccess: () => navigate(`/trails/${trailId}`),
      onError: (error) => {
        if (isAxiosError(error) && error.response) {
          const status = error.response.status;
          if (status === 404)
            alert("The trail or camping spot could not be found.");
          else if (status === 500)
            alert("Oops! Something went wrong on the server.");
          else if (status === 401 || status === 403)
            alert("You do not have permission.");
          else
            alert("Could not link the camping spot due to an unknown error.");
        } else {
          alert("Network error: Could not reach the server.");
        }
      },
    });
  };

  return (
    <div
      className="pt-28 min-h-screen bg-[#0f1115] text-white p-8 font-sans bg-cover bg-center bg-no-repeat bg-fixed"
      style={{
        backgroundImage: `linear-gradient(rgba(15, 17, 21, 0.55), rgba(15, 17, 21, 0.85)), url(${background})`,
      }}
    >
      <div className="max-w-5xl mx-auto">
        <header className="mb-10 text-center md:text-left">
          <h1 className="text-4xl font-bold mb-2">Add Camping Spot</h1>
          <p className="text-gray-50">
            Share a new location or select an existing community spot!
          </p>
        </header>

        {/* TABS */}
        <div className="flex bg-[#111316]/80 p-1 rounded-xl w-full max-w-md mb-8 border border-slate-800">
          <button
            onClick={() => setMode("create")}
            className={`flex-1 py-3 px-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
              mode === "create"
                ? "bg-emerald-600 text-white shadow-md"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <HiOutlinePlus className="text-lg" /> Create New
          </button>
          <button
            onClick={() => setMode("select")}
            className={`flex-1 py-3 px-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
              mode === "select"
                ? "bg-emerald-600 text-white shadow-md"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <HiOutlineSearch className="text-lg" /> Select Existing
          </button>
        </div>

        {/* CREATE */}
        {mode === "create" ? (
          <form
            onSubmit={formik.handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <div className="space-y-6">
              <CampingBasicInfoSection formik={formik} />
              <PhotoUploadSection formik={formik} />
            </div>
            <div className="space-y-6 flex flex-col">
              <CampingLocationSection formik={formik} />
              <div className="mt-auto pt-6">
                <button
                  type="submit"
                  disabled={createSpotMutation.isPending}
                  className="w-full bg-linear-to-r from-emerald-700 to-emerald-900 hover:from-emerald-600 hover:to-emerald-800 py-4 rounded-xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-all shadow-lg shadow-emerald-900/30 disabled:opacity-50"
                >
                  <HiOutlineLightningBolt />
                  {createSpotMutation.isPending
                    ? "Saving location..."
                    : "Add New Camping Spot"}
                </button>
              </div>
            </div>
          </form>
        ) : (
          /* SELECT */
          <div className="bg-[#111316]/80 border border-slate-800 p-6 md:p-8 rounded-2xl">
            <h2 className="text-2xl font-bold mb-6">Select from Community</h2>

            {isLoadingSpots ? (
              <div className="text-center text-emerald-500 animate-pulse py-10">
                Loading community spots...
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-125 overflow-y-auto pr-2 custom-scrollbar">
                {existingSpots?.map((spot: CampingSpotResponse) => (
                  <CampingCard
                    key={spot.campingSpotId}
                    camping={spot}
                    isSelected={selectedSpotId === spot.campingSpotId}
                    onClick={() => setSelectedSpotId(spot.campingSpotId)}
                  />
                ))}
              </div>
            )}

            <div className="mt-8 flex justify-end">
              <button
                onClick={handleLinkSpot}
                disabled={!selectedSpotId || linkSpotMutation.isPending}
                className="bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-500 text-white py-3 px-8 rounded-xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-all shadow-lg"
              >
                {linkSpotMutation.isPending
                  ? "Linking..."
                  : "Link selected spot to trail"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CampingSpotCreatingPage;

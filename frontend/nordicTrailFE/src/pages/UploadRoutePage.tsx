import { useState } from "react";
import { useFormik } from "formik";
import { HiOutlineLightningBolt } from "react-icons/hi";
import {
  type TrailCoords,
  type TrailFormValues,
  TrailSchema,
} from "../types/uploadRoute";
import { getTrailCoordinates } from "../utils/gpxHelper";
import BasicInfoSection from "../components/UploadTrail/BasicInfoSection";
import PhotoUploadSection from "../components/UploadTrail/PhotoUploadSection";
import GpxUploadSection from "../components/UploadTrail/GpxUploadSection";
import backgroundJPG from "../assets/backgroundUpload.jpg";

import { useUploadTrail } from "../hooks/useUploadTrail";

type GpxState =
  | { status: "idle" }
  | { status: "error" }
  | { status: "success"; coords: TrailCoords };

const UploadRoutePage = () => {
  const [gpxState, setGpxState] = useState<GpxState>({ status: "idle" });
  const uploadTrailMutation = useUploadTrail();

  const formik = useFormik<TrailFormValues>({
    initialValues: {
      title: "",
      shortDescription: "",
      distanceInKm: "",
      difficulty: "Easy",
      gpxFile: null,
      pictures: [],
      latitude: null,
      longitude: null,
    },
    validationSchema: TrailSchema,
    onSubmit: (values, { setSubmitting }) => {
      const formData = new FormData();
      formData.append("Title", values.title);
      formData.append("ShortDescription", values.shortDescription);
      formData.append("DistanceInKm", values.distanceInKm.toString());
      formData.append("Difficulty", values.difficulty);

      if (values.gpxFile) formData.append("GpxFile", values.gpxFile);
      if (values.latitude !== null)
        formData.append("Latitude", values.latitude.toString());
      if (values.longitude !== null)
        formData.append("Longitude", values.longitude.toString());
      values.pictures.forEach((pic) => formData.append("Pictures", pic));
      uploadTrailMutation.mutate(formData, {
        onSettled: () => setSubmitting(false),
      });
    },
  });

  const handleGpxFileChange = async (file: File | null) => {
    formik.setFieldValue("gpxFile", file);

    if (!file) {
      setGpxState({ status: "idle" }); //this sets the state back to idle when the user removes the file, allowing them to upload a new one without refreshing the page
      formik.setFieldValue("latitude", null);
      formik.setFieldValue("longitude", null);
      return;
    }

    // Try to extract coordinates from the GPX file
    const coords = await getTrailCoordinates(file);

    if (!coords) {
      setGpxState({ status: "error" });
      formik.setFieldValue("latitude", null);
      formik.setFieldValue("longitude", null);
    } else {
      setGpxState({ status: "success", coords }); //this sets the state to success and stores the coordinates when a valid GPX file is uploaded
      formik.setFieldValue("latitude", coords.lat);
      formik.setFieldValue("longitude", coords.lon);
    }
  };

  return (
    <div
      className="min-h-screen bg-[#0f1115] text-white p-8 pt-28 font-sans bg-cover bg-center bg-no-repeat bg-fixed"
      style={{
        backgroundImage: `linear-gradient(rgba(15, 17, 21, 0.25), rgba(15, 17, 21, 0.85)), url(${backgroundJPG})`,
      }}
    >
      <div className="max-w-5xl mx-auto">
        <header className="mb-10">
          <h1 className="text-4xl font-bold mb-2 text-green-950">
            Upload new trail
          </h1>
          <p className="text-amber-50 text-lg">
            Add your trail to our database and help others walk the path you
            shaped!
          </p>
        </header>

        <form
          onSubmit={formik.handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <div className="space-y-6">
            <BasicInfoSection formik={formik} />
            <PhotoUploadSection formik={formik} />
          </div>

          <div className="space-y-6">
            <GpxUploadSection
              formik={formik}
              gpxCoords={gpxState.status === "success" ? gpxState.coords : null}
              gpxCoordsError={gpxState.status === "error"}
              onFileChange={handleGpxFileChange}
            />

            <button
              type="submit"
              disabled={
                formik.isSubmitting ||
                gpxState.status === "error" ||
                uploadTrailMutation.isPending
              }
              className="w-full bg-linear-to-r from-emerald-700 to-emerald-900 hover:from-emerald-600 hover:to-emerald-800 py-4 rounded-xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-all shadow-lg shadow-emerald-900/30 disabled:opacity-50"
            >
              <HiOutlineLightningBolt />
              {formik.isSubmitting || uploadTrailMutation.isPending
                ? "Loading..."
                : "Add Trail"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadRoutePage;

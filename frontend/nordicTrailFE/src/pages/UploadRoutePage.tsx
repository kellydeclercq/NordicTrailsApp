import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { HiOutlineLightningBolt } from "react-icons/hi";
import { useNavigate } from "react-router";
import { type TrailFormValues } from "../types/uploadRoute";
import { trailAxios } from "../api/trailApi";
import BasicInfoSection from "../components/UploadTrail/BasicInfoSection";
import PhotoUploadSection from "../components/UploadTrail/PhotoUploadSection";
import GpxUploadSection from "../components/UploadTrail/GpxUploadSection";
import backgroundJPG from "../assets/backgroundUpload.jpg";


const TrailSchema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  shortDescription: Yup.string().max(500, "Description is too long"),
  distanceInKm: Yup.number()
    .positive("Distance must be positive")
    .required("Distance is required"),
  difficulty: Yup.string().required("Difficulty is required"),
  gpxFile: Yup.mixed().required("GPX file is required"),
});

const UploadRoutePage = () => {
  const navigate = useNavigate();

  const formik = useFormik<TrailFormValues>({
    initialValues: {
      title: "",
      shortDescription: "",
      distanceInKm: "",
      difficulty: "Easy",
      gpxFile: null,
      pictures: [],
      CreatedByUserID: "",
    },
    validationSchema: TrailSchema,
    onSubmit: async (values, { setSubmitting }) => {
      const formData = new FormData();
      formData.append("Title", values.title);
      formData.append("ShortDescription", values.shortDescription);
      formData.append("DistanceInKm", values.distanceInKm.toString());
      formData.append("Difficulty", values.difficulty);
      formData.append("CreatedByUserID", "user-123");

      if (values.gpxFile) formData.append("GpxFile", values.gpxFile);
      values.pictures.forEach((pic) => formData.append("Pictures", pic));

      try {
        console.log("Sending data to API...");
        const response = await trailAxios.post("trails", formData);
        const newTrailId: number = response.data.id || response.data.trailId;

        console.log("Trail successfully added:", response.data);
        navigate(`/trails/${newTrailId}`);
      } catch (error) {
        console.error("Error uploading trail:", error);
        alert("Something went wrong while uploading.");
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div
      className="min-h-screen bg-[#0f1115] text-white p-8 font-sans bg-cover bg-center bg-no-repeat bg-fixed"
      style={{
        backgroundImage: `linear-gradient(rgba(15, 17, 21, 0.25), rgba(15, 17, 21, 0.85)), url(${backgroundJPG})`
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
          {/* Linker Kolom */}
          <div className="space-y-6">
            <BasicInfoSection formik={formik} />
            <PhotoUploadSection formik={formik} />
          </div>

          {/* Rechter Kolom */}
          <div className="space-y-6">
            <GpxUploadSection formik={formik} />

            <button
              type="submit"
              disabled={formik.isSubmitting}
              className="w-full bg-linear-to-r from-emerald-700 to-emerald-900 hover:from-emerald-600 hover:to-emerald-800 py-4 rounded-xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-all shadow-lg shadow-emerald-900/30 disabled:opacity-50"
            >
              <HiOutlineLightningBolt />
              {formik.isSubmitting ? "Loading..." : "Add Trail"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadRoutePage;

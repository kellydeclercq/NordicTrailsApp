import { use, useState } from "react";
import { useFormik } from "formik";
import { HiOutlineLightningBolt } from "react-icons/hi";
import { useNavigate } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import {
  type TrailCoords,
  type TrailFormValues,
  TrailSchema,
} from "../types/uploadRoute";
import { trailAxios } from "../api/trailApi";
import { getTrailCoordinates } from "../utils/gpxHelper";
import BasicInfoSection from "../components/UploadTrail/BasicInfoSection";
import PhotoUploadSection from "../components/UploadTrail/PhotoUploadSection";
import GpxUploadSection from "../components/UploadTrail/GpxUploadSection";
import backgroundJPG from "../assets/backgroundUpload.jpg";
import { useAuth } from "react-oidc-context";

type GpxState =
  | { status: "idle" }
  | { status: "error" }
  | { status: "success"; coords: TrailCoords };

const UploadRoutePage = () => {
  const navigate = useNavigate();
  const {user} = useAuth();
  console.log("user id:", user?.access_token)
  const [gpxState, setGpxState] = useState<GpxState>({ status: "idle" });

  const uploadTrailMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await trailAxios.post("trails", formData, {
        headers: {
          Authorization: `Bearer ${user?.access_token}`,
        },
      });
      return response.data;
    },
    onSuccess: (data) => {
      const newTrailId: number = data.id ?? data.trailId;
      navigate(`/trails/${newTrailId}`);
    },
    onError: (error: AxiosError) => {
      console.error("Error uploading trail:", error);
      if (error.response?.status === 400) {
        alert(
          "Oops! The entered data is not valid (400 Bad Request). Check if all fields and the GPX file are correct.",
        );
      } else {
        alert(
          "Something went wrong while uploading the route. Please try again later.",
        );
      }
    },
  });

  //TODO userID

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
      setGpxState({ status: "idle" });
      formik.setFieldValue("latitude", null);
      formik.setFieldValue("longitude", null);
      return;
    }

    const coords = await getTrailCoordinates(file);

    if (!coords) {
      setGpxState({ status: "error" });
      formik.setFieldValue("latitude", null);
      formik.setFieldValue("longitude", null);
    } else {
      setGpxState({ status: "success", coords });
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

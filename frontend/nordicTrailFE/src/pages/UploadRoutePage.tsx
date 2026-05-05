import { useState, useEffect } from "react";
import { useFormik } from "formik";
import { HiOutlineLightningBolt } from "react-icons/hi";
import { useNavigate } from "react-router";
import { type TrailCoords, type TrailFormValues, TrailSchema } from "../types/uploadRoute";
import { trailAxios } from "../api/trailApi";
import { getTrailCoordinates} from "../utils/gpxHelper";
import BasicInfoSection from "../components/UploadTrail/BasicInfoSection";
import PhotoUploadSection from "../components/UploadTrail/PhotoUploadSection";
import GpxUploadSection from "../components/UploadTrail/GpxUploadSection";
import backgroundJPG from "../assets/backgroundUpload.jpg";
import { useAuthorization } from "../hooks/UseAuthorization";


//TODO 400 bad request opvangen!


const UploadRoutePage = () => {
  const { user } = useAuthorization();
  const navigate = useNavigate();
  const [gpxCoords, setGpxCoords] = useState<TrailCoords | null>(null);
  const [gpxCoordsError, setGpxCoordsError] = useState(false);

  const formik = useFormik<TrailFormValues>({
    initialValues: {
      title: "",
      shortDescription: "",
      distanceInKm: "",
      difficulty: "Easy",
      gpxFile: null,
      pictures: [],
      CreatedByUserID: "",
      latitude: null,
      longitude: null,
    },
    validationSchema: TrailSchema,
    onSubmit: async (values, { setSubmitting }) => {
      const formData = new FormData();
      formData.append("Title", values.title);
      formData.append("ShortDescription", values.shortDescription);
      formData.append("DistanceInKm", values.distanceInKm.toString());
      formData.append("Difficulty", values.difficulty);
      formData.append("CreatedByUserID", user!.id);

      if (values.gpxFile) formData.append("GpxFile", values.gpxFile);
      if (values.latitude !== null)
        formData.append("Latitude", values.latitude.toString());
      if (values.longitude !== null)
        formData.append("Longitude", values.longitude.toString());
      values.pictures.forEach((pic) => formData.append("Pictures", pic));

      try {
        const response = await trailAxios.post("trails", formData);
        const newTrailId: number = response.data.id ?? response.data.trailId;
        navigate(`/trails/${newTrailId}`);
      } catch (error) {
        console.error("Error uploading trail:", error);
        alert("Something went wrong while uploading.");
      } finally {
        setSubmitting(false);
      }
    },
  });

  const {
    setFieldValue,
    values: { gpxFile },
  } = formik;

  useEffect(() => {

    if (!gpxFile) {
      setGpxCoords(null);
      setGpxCoordsError(false);
      setFieldValue("latitude", null);
      setFieldValue("longitude", null);
      return;
    }

    getTrailCoordinates(gpxFile).then((coords: TrailCoords | null) => {
      if (!coords) {
        setGpxCoords(null);
        setGpxCoordsError(true);
        setFieldValue("latitude", null);
        setFieldValue("longitude", null);
      } else {
        setGpxCoords(coords);
        setGpxCoordsError(false);
        setFieldValue("latitude", coords.lat);
        setFieldValue("longitude", coords.lon);
      }
    });
  }, [gpxFile, setFieldValue]);

  return (
    <div
      className="min-h-screen bg-[#0f1115] text-white p-8 font-sans bg-cover bg-center bg-no-repeat bg-fixed"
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
              gpxCoords={gpxCoords}
              gpxCoordsError={gpxCoordsError}
            />

            <button
              type="submit"
              disabled={formik.isSubmitting || gpxCoordsError}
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

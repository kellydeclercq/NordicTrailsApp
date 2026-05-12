import { useFormik } from "formik";
import { useNavigate, useParams } from "react-router";
import { HiOutlineLightningBolt } from "react-icons/hi";
import { trailAxios } from "../api/trailApi"; // Of je aparte campingApi bestand
import { CampingSpotSchema, type CampingSpotFormValues, type CampingSpotResponse } from "../types/campingSpot";
import CampingBasicInfoSection from "../components/UploadCampspot/CampingBasicInfoSection";
import CampingLocationSection from "../components/UploadCampspot/CampingLocationSection";
import PhotoUploadSection from "../components/UploadTrail/PhotoUploadSection";
import background from "../assets/backgroundCampingspot.jpg"
import { useAuth } from "react-oidc-context";



const CampingSpotCreatingPage = () => {
  const navigate = useNavigate();
  const {user} = useAuth();
  const {trailId} = useParams();
    console.log(trailId);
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
    onSubmit: async (values, { setSubmitting }) => {
      const formData = new FormData();

      // Verplichte velden
      formData.append("Name", values.name);
      formData.append("Description", values.description);
      formData.append("Latitude", values.latitude.toString());
      formData.append("Longitude", values.longitude.toString());
      formData.append("CampingType", values.campingType);

      // optionele string velden (alleen toevoegen als ze zijn ingevuld)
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

      // fotos
      values.pictures.forEach((pic) => formData.append("Pictures", pic));

      try {
        console.log("Sending camping data to API...");

        const response = await trailAxios.post<CampingSpotResponse>(
          `trails/${trailId}/campingspots`,
          formData,
          {headers: {
          Authorization: `Bearer ${user?.access_token}`,
        }},
        );

        const newCampingId = response.data.campingSpotId;

        console.log("Camping spot successfully added:", response.data);

        // naar detailpagina
        navigate(`/campings/${newCampingId}`);

      } catch (error) {
        console.error("Error uploading camping spot:", error);
        alert("Something went wrong while uploading the camping spot.");
      } finally {
        setSubmitting(false);
      }
    },
  });
  
  return (
    <div
      className=" pt-28 min-h-screen bg-[#0f1115] text-white p-8 font-sans bg-cover bg-center bg-no-repeat bg-fixed"
      style={{
        backgroundImage: `linear-gradient(rgba(15, 17, 21, 0.55), rgba(15, 17, 21, 0.85)), url(${background})`,
      }}
    >
      <div className="max-w-5xl mx-auto">
        <header className="mb-10">
          <h1 className="text-4xl font-bold mb-2">Add Camping Spot</h1>
          <p className="text-gray-50">
            Share a great location to sleep under the stars!
          </p>
        </header>

        <form
          onSubmit={formik.handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {/* Linker Kolom */}
          <div className="space-y-6">
            <CampingBasicInfoSection formik={formik} />
            <PhotoUploadSection formik={formik} />
          </div>

          {/* Rechter Kolom */}
          <div className="space-y-6 flex flex-col">
            <CampingLocationSection formik={formik} />

            <div className="mt-auto pt-6">
              <button
                type="submit"
                disabled={formik.isSubmitting}
                className="w-full bg-linear-to-r from-emerald-700 to-emerald-900 hover:from-emerald-600 hover:to-emerald-800 py-4 rounded-xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-all shadow-lg shadow-emerald-900/30 disabled:opacity-50"
              >
                <HiOutlineLightningBolt />
                {formik.isSubmitting
                  ? "Saving location..."
                  : "Add Camping Spot"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

//TODO add option to choose an already existing campingSpot!

export default CampingSpotCreatingPage;

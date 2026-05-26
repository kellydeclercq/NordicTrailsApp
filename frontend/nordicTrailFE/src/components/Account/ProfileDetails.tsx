
import { useState } from "react";
import { useFormik } from "formik";
import { FaPencilAlt, FaTimes, FaSave } from "react-icons/fa";
import {
  ProfileSchema,
  useUpdateProfileMutation,
} from "../../hooks/useUpdateProfileMutation";
import type { UserProfileData } from "../../types/User";

interface ProfileDetailsProps {
  userProfile: UserProfileData; 
}

const ProfileDetails = ({ userProfile }: ProfileDetailsProps) => {
  const [editingField, setEditingField] = useState<"name" | "phone" | null>(
    null,
  );

  const updateProfileMutation = useUpdateProfileMutation(() => {
    setEditingField(null); // Sluit invulveld af op succes
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      displayName: userProfile?.displayName || "",
      phoneNumber: userProfile?.phoneNumber || "",
    },
    validationSchema: ProfileSchema,
    onSubmit: (values) => {
      updateProfileMutation.mutate({ //dit is de functie die de update uitvoert, deze komt uit de custom hook useUpdateProfileMutation
        displayName: values.displayName,
        phoneNumber: values.phoneNumber,
      });
    },
  });

  return (
    <div className="bg-black/20 rounded-2xl p-6 shadow-xl">
      <h2 className="text-xl font-bold text-white mb-6 pb-2 border-[#a0f0a0]/50 pt-0.5 border text-center rounded-full">
        Profile Details
      </h2>

      {/* Error weergave */}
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
                {formik.touched.displayName && formik.errors.displayName ? (
                  <div className="text-red-500 text-xs mt-1">
                    {formik.errors.displayName as string}
                  </div>
                ) : null}
              </div>
            ) : (
              <>
                <p className="text-lg font-medium text-slate-200">
                  {userProfile?.displayName || "Choose username"}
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
                {formik.touched.phoneNumber && formik.errors.phoneNumber ? (
                  <div className="text-red-500 text-xs mt-1">
                    {formik.errors.phoneNumber as string}
                  </div>
                ) : null}
              </div>
            ) : (
              <>
                <p className="text-lg font-medium text-slate-200">
                  {userProfile?.phoneNumber || "No phone number added"}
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
  );
};

export default ProfileDetails;

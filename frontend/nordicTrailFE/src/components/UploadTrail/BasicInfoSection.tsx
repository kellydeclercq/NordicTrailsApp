import { type FormikProps } from "formik";
import { HiOutlineInformationCircle } from "react-icons/hi";
import {type TrailFormValues } from "../../types/uploadRoute";
import { difficultyValues } from "../../types/index";

interface FormSectionProps {
  formik: FormikProps<TrailFormValues>;
}


const BasicInfoSection = ({ formik }: FormSectionProps) => {
  return (
    <section className="bg-[#1a1d23] p-6 rounded-xl border border-gray-800">
      <div className="flex items-center gap-2 mb-6 text-emerald-500">
        <HiOutlineInformationCircle size={24} />
        <h2 className="text-xl font-semibold text-white">Basic Information</h2>
      </div>

      <div className="space-y-4">
      
        <div>
          <label className="block text-sm text-gray-400 mb-1">
            Title of the trail
          </label>
          <input
            type="text"
            {...formik.getFieldProps("title")}
            className={`w-full bg-[#242930] border rounded-lg p-3 focus:outline-none focus:border-emerald-500 transition-colors ${
              formik.touched.title && formik.errors.title
                ? "border-red-500"
                : "border-gray-700"
            }`}
          />
          {formik.touched.title && formik.errors.title && (
            <div className="text-red-500 text-xs mt-1">
              {formik.errors.title}
            </div>
          )}
        </div>

       
        <div>
          <label className="block text-sm text-gray-400 mb-1">
            Description
          </label>
          <textarea
            {...formik.getFieldProps("shortDescription")}
            className="w-full bg-[#242930] border border-gray-700 rounded-lg p-3 h-24 focus:outline-none focus:border-emerald-500 transition-colors"
          />
          {formik.touched.shortDescription && formik.errors.shortDescription && (
            <div className="text-red-500 text-xs mt-1">
              {formik.errors.shortDescription}
            </div>)}
        </div>

        {/* Distance */}
        <div>
          <label className="block text-sm text-gray-400 mb-1">
            Distance (km)
          </label>
          <input
            type="number"
            {...formik.getFieldProps("distanceInKm")}
            className={`w-full bg-[#242930] border rounded-lg p-3 focus:outline-none focus:border-emerald-500 transition-colors ${
              formik.touched.distanceInKm && formik.errors.distanceInKm
                ? "border-red-500"
                : "border-gray-700"
            }`}
          />
          {formik.touched.distanceInKm && formik.errors.distanceInKm && (
            <div className="text-red-500 text-xs mt-1">
              {formik.errors.distanceInKm}
            </div>
          )}
        </div>

        {/* Difficulty */}
        <div>
          <label className="block text-sm text-gray-400 mb-1">Difficulty</label>
          <select
            {...formik.getFieldProps("difficulty")}
            className="w-full bg-[#242930] border border-gray-700 rounded-lg p-3 focus:outline-none focus:border-emerald-500 transition-colors"
          >
            {difficultyValues.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
};


export default BasicInfoSection;

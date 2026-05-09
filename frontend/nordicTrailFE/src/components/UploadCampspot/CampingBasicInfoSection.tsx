import { HiOutlineInformationCircle } from "react-icons/hi";
import {
  type CampingFormSectionProps,
} from "../../types/campingSpot";
import { campingTypes } from "../../types/index";

const CampingBasicInfoSection = ({ formik }: CampingFormSectionProps) => {
  return (
    <section className="bg-[#1a1d23] p-6 rounded-xl border border-gray-800">
      <div className="flex items-center gap-2 mb-6 text-emerald-500">
        <HiOutlineInformationCircle size={24} />
        <h2 className="text-xl font-semibold text-white">Basic Information</h2>
      </div>

      <div className="space-y-4">
        {/* Name */}
        <div>
          <label className="block text-sm text-gray-400 mb-1">
            Camping Name *
          </label>
          <input
            type="text"
            {...formik.getFieldProps("name")}
            className={`w-full bg-[#242930] border rounded-lg p-3 focus:outline-none focus:border-emerald-500 transition-colors ${
              formik.touched.name && formik.errors.name
                ? "border-red-500"
                : "border-gray-700"
            }`}
          />
          {formik.touched.name && formik.errors.name && (
            <div className="text-red-500 text-xs mt-1">
              {formik.errors.name}
            </div>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm text-gray-400 mb-1">
            Description *
          </label>
          <textarea
            {...formik.getFieldProps("description")}
            className={`w-full bg-[#242930] border rounded-lg p-3 h-24 focus:outline-none focus:border-emerald-500 transition-colors ${
              formik.touched.description && formik.errors.description
                ? "border-red-500"
                : "border-gray-700"
            }`}
          />
          {formik.touched.description && formik.errors.description && (
            <div className="text-red-500 text-xs mt-1">
              {formik.errors.description}
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Camping Type */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">Type *</label>
            <select
              {...formik.getFieldProps("campingType")}
              className="w-full bg-[#242930] border border-gray-700 rounded-lg p-3 focus:outline-none focus:border-emerald-500 transition-colors"
            >
              {campingTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* Telephone */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Telephone
            </label>
            <input
              type="tel"
              {...formik.getFieldProps("telephoneNumberCamping")}
              className="w-full bg-[#242930] border border-gray-700 rounded-lg p-3 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CampingBasicInfoSection;

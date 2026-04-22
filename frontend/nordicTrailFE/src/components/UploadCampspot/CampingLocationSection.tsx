
import { HiOutlineMap } from "react-icons/hi";
import type { CampingFormSectionProps } from "../../types/campingSpot";

const CampingLocationSection = ({ formik }: CampingFormSectionProps) => {
  return (
    <div className="bg-[#1a1d23] p-6 rounded-xl border border-gray-800">
      <div className="flex items-center gap-2 mb-6 text-emerald-500">
        <HiOutlineMap size={24} />
        <h2 className="text-xl font-semibold text-white">Location Details</h2>
      </div>

      <div className="space-y-4">
        {/* Address Row */}
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-7">
            <label className="block text-sm text-gray-400 mb-1">Street</label>
            <input
              type="text"
              {...formik.getFieldProps("addressStreet")}
              className="w-full bg-[#242930] border border-gray-700 rounded-lg p-3 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>
          <div className="col-span-2">
            <label className="block text-sm text-gray-400 mb-1">Nr</label>
            <input
              type="text"
              {...formik.getFieldProps("addressHouseNumber")}
              className="w-full bg-[#242930] border border-gray-700 rounded-lg p-3 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>
          <div className="col-span-3">
            <label className="block text-sm text-gray-400 mb-1">Postal</label>
            <input
              type="text"
              {...formik.getFieldProps("addressPostalCode")}
              className="w-full bg-[#242930] border border-gray-700 rounded-lg p-3 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>
        </div>

        {/* Coordinates Row */}
        <div className="grid grid-cols-2 gap-4 pt-2">
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Latitude *
            </label>
            <input
              type="number"
              step="0.0000001"
              {...formik.getFieldProps("latitude")} //snellere manier om de input waarden voor Formik (onblur, onchange, value, ...) toe te passen
              // spread operator
              className={`w-full bg-[#242930] border rounded-lg p-3 focus:outline-none focus:border-emerald-500 transition-colors ${
                formik.touched.latitude && formik.errors.latitude
                  ? "border-red-500"
                  : "border-gray-700"
              }`}
            />
            {formik.touched.latitude && formik.errors.latitude && (
              <div className="text-red-500 text-xs mt-1">
                {formik.errors.latitude}
              </div>
            )}
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Longitude *
            </label>
            <input
              type="number"
              step="0.0000001"
              {...formik.getFieldProps("longitude")}
              className={`w-full bg-[#242930] border rounded-lg p-3 focus:outline-none focus:border-emerald-500 transition-colors ${
                formik.touched.longitude && formik.errors.longitude
                  ? "border-red-500"
                  : "border-gray-700"
              }`}
            />
            {formik.touched.longitude && formik.errors.longitude && (
              <div className="text-red-500 text-xs mt-1">
                {formik.errors.longitude}
              </div>
            )}
          </div>
        </div>
        <p className="block text-sm text-gray-500 italic mb-1">
          * Decimal notation 
        </p>
      </div>
    </div>
  );
};

export default CampingLocationSection;

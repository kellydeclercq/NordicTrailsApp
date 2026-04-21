import { HiOutlineMap } from "react-icons/hi";
import type { FormSectionProps } from "../../types/uploadRoute";

const GpxUploadSection = ({ formik }: FormSectionProps) => {
  return (
    <section className="bg-[#1a1d23] p-6 rounded-xl border border-gray-800 text-center flex-1">
      <div className="flex items-center gap-2 mb-6 text-emerald-500 text-left">
        <HiOutlineMap size={24} />
        <h2 className="text-xl font-semibold text-white">GPX File</h2>
      </div>
      <input
        type="file"
        id="gpx-input"
        className="hidden"
        onChange={(e) => formik.setFieldValue("gpxFile", e.target.files?.[0])}
      />
      <label htmlFor="gpx-input" className="cursor-pointer block">
        <div className="bg-[#242930] p-8 rounded-xl border border-gray-700 hover:border-emerald-600 transition-all">
          <HiOutlineMap size={40} className="mx-auto mb-2 text-gray-400" />
          <p className="font-medium text-gray-300">
            {formik.values.gpxFile ? formik.values.gpxFile.name : "Choose file"}
          </p>
        </div>
      </label>
      {formik.touched.gpxFile && formik.errors.gpxFile && (
        <div className="text-red-500 text-xs mt-2 text-left">
          {formik.errors.gpxFile}
        </div>
      )}
    </section>
  );
};

export default GpxUploadSection;

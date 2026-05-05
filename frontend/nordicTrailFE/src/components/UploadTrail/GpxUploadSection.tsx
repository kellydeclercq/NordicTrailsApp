import { HiOutlineMap } from "react-icons/hi";
import { HiExclamationCircle } from "react-icons/hi";
import type { FormSectionProps, TrailCoords } from "../../types/uploadRoute";

interface GpxUploadSectionProps extends FormSectionProps {
  gpxCoords: TrailCoords | null;
  gpxCoordsError: boolean;
}

const GpxUploadSection = ({
  formik,
  gpxCoords,
  gpxCoordsError,
}: GpxUploadSectionProps) => {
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
        accept=".gpx"
        onChange={(e) =>
          formik.setFieldValue("gpxFile", e.target.files?.[0] ?? null)
        }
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
        <p className="text-red-500 text-xs mt-2 text-left">
          {formik.errors.gpxFile}
        </p>
      )}

      {gpxCoordsError && (
        <div className="mt-3 flex items-center gap-2 bg-red-950/40 border border-red-700 rounded-lg px-4 py-3 text-left">
          <HiExclamationCircle size={18} className="text-red-500 shrink-0" />
          <p className="text-red-400 text-sm">
            This GPX file is not usable — no valid coordinates were found.
          </p>
        </div>
      )}

      {gpxCoords && !gpxCoordsError && (
        <div className="mt-3 bg-emerald-950/40 border border-emerald-800 rounded-lg px-4 py-3 text-left">
          <p className="text-emerald-400 text-xs font-semibold uppercase tracking-wide mb-1">
            Coordinates detected
          </p>
          <p className="text-gray-300 text-sm font-mono">
            {gpxCoords.lat.toFixed(5)}, {gpxCoords.lon.toFixed(5)}
          </p>
        </div>
      )}
    </section>
  );
};

export default GpxUploadSection;

import { HiOutlineCamera } from "react-icons/hi";
import type { FormikProps } from "formik";

interface SharedPhotoProps<T extends { pictures: File[] }> {
  formik: FormikProps<T>;
}

const PhotoUploadSection = <T extends { pictures: File[] }>({
  formik,
}: SharedPhotoProps<T>) => {
  // Formk errors op arrays soms lastig zijn met TypeScript
  // check hier of de error een string is
  const pictureError =
    typeof formik.errors.pictures === "string" ? formik.errors.pictures : null;
  const isTouched = formik.touched.pictures || formik.submitCount > 0;
  const hasError = Boolean(pictureError && isTouched);

  return (
    <section className="bg-[#1a1d23] p-6 rounded-xl border border-gray-800">
      <div className="flex items-center gap-2 mb-6 text-emerald-500">
        <HiOutlineCamera size={24} />
        <h2 className="text-xl font-semibold text-white">Upload Pictures</h2>
      </div>

      <div
        className={`border-2 border-dashed transition-colors rounded-xl p-10 text-center relative border-gray-700 hover:border-emerald-600`}
      >
        <input
          type="file"
          multiple
          className="absolute inset-0 opacity-0 cursor-pointer"
          onChange={(e) => {
            const files = e.target.files ? Array.from(e.target.files) : [];
            formik.setFieldValue("pictures", files);
            // met dit weet formik dat de gebruiker interactie heeft gehad met dit veld
            formik.setFieldTouched("pictures", true, false);
          }}
        />

        <HiOutlineCamera className="text-3xl mx-auto mb-2 text-emerald-500" />
        <p className="text-sm text-gray-300">Click to select pictures</p>

        {formik.values.pictures?.length > 0 && (
          <p className="text-emerald-500 text-xs mt-2 font-medium">
            {formik.values.pictures.length} selected
          </p>
        )}
      </div>

      {hasError && (
        <p className="text-red-500 text-xs mt-2 text-left">{pictureError}</p>
      )}
    </section>
  );
};

export default PhotoUploadSection;

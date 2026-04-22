import { HiOutlineCamera } from "react-icons/hi";
import type { FormikProps } from "formik";

interface SharedPhotoProps<T extends { pictures: File[] }> {
  //omweg zodat zowel trail als campingspot dit kunnen gebruiken bij het aanmaken van object in BE
  //T zorgt voor algemene typering zoalng er maar een File[] inzit kan je deze component gebruikten
  formik: FormikProps<T>;
}

const PhotoUploadSection = <T extends { pictures: File[] }>({ 
  formik,
}: SharedPhotoProps<T>) => {
  return (
    <section className="bg-[#1a1d23] p-6 rounded-xl border border-gray-800">
      <div className="flex items-center gap-2 mb-6 text-emerald-500">
        <HiOutlineCamera size={24} />
        <h2 className="text-xl font-semibold text-white">Upload Pictures</h2>
      </div>
      <div className="border-2 border-dashed border-gray-700 hover:border-emerald-600 transition-colors rounded-xl p-10 text-center relative">
        <input
          type="file"
          multiple
          className="absolute inset-0 opacity-0 cursor-pointer"
          onChange={(e) => {
            const files = e.target.files ? Array.from(e.target.files) : [];
            formik.setFieldValue("pictures", files);
          }}
        />
        <HiOutlineCamera className="text-emerald-500 text-3xl mx-auto mb-2" />
        <p className="text-sm text-gray-300">Click to select pictures</p>
        {formik.values.pictures?.length > 0 && (
          <p className="text-emerald-500 text-xs mt-2 font-medium">
            {formik.values.pictures.length} selected
          </p>
        )}
      </div>
    </section>
  );
};

export default PhotoUploadSection;

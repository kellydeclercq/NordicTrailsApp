import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { reviewAxios } from "../../api/communityApi";
import { useQueryClient } from "@tanstack/react-query";
import axios from "axios";

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  trailId: number;
}

const ReviewModal = ({ isOpen, onClose, trailId }: ReviewModalProps) => {
  const queryClient = useQueryClient();
  const [serverError, setServerError] = useState<string | null>(null);

  const formik = useFormik({
    initialValues: {
      userDisplayName: "",
      rating: 5,
      text: "",
    },
    validationSchema: Yup.object({
      userDisplayName: Yup.string()
        .required("Name is required")
        .min(2, "Name must be at least 2 characters"),
      rating: Yup.number()
        .required("Rating is required")
        .min(1, "Minimum rating is 1")
        .max(5, "Maximum rating is 5"),
      text: Yup.string()
        .required("Review text is required")
        .min(10, "Review must be at least 10 characters long")
        .max(100, "Review cannot exceed 100 characters"),
    }),
    onSubmit: async (values, { resetForm }) => {
      setServerError(null);
      try {
        await reviewAxios.post(`/reviews/trails/${trailId}`, {
          userDisplayName: values.userDisplayName,
          rating: values.rating,
          text: values.text,
        });

        queryClient.invalidateQueries({
          queryKey: ["trails", String(trailId)],
        });

        resetForm();
        onClose();
      } catch (error) {
        if (axios.isAxiosError(error) && error.response) {

          setServerError(
            "Your review could not be submitted. Please try again.",
          );
        } else {

          setServerError(
            "The server is currently unavailable. Please try again later.",
          );
        }
        console.error("Failed to submit review", error);
      }
    },
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-2xl p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white text-xl font-bold"
        >
          &times;
        </button>

        <h2 className="text-2xl font-bold text-white mb-6">Write a Review</h2>

        {serverError && (
          <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/40 text-red-400 text-sm rounded-lg px-4 py-3 mb-4">
            <span className="text-base">⚠</span>
            <span>{serverError}</span>
          </div>
        )}

        <form onSubmit={formik.handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Your Name
            </label>
            <input
              type="text"
              name="userDisplayName"
              value={formik.values.userDisplayName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`w-full bg-slate-800 border ${formik.touched.userDisplayName && formik.errors.userDisplayName ? "border-red-500" : "border-slate-600"} rounded-lg p-3 text-white focus:outline-none focus:border-[#a0f0a0]`}
              placeholder="John Doe"
            />
            {formik.touched.userDisplayName &&
              formik.errors.userDisplayName && (
                <p className="text-red-500 text-xs mt-1">
                  {formik.errors.userDisplayName}
                </p>
              )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Rating (1-5)
            </label>
            <input
              type="number"
              name="rating"
              min="1"
              max="5"
              value={formik.values.rating}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`w-full bg-slate-800 border ${formik.touched.rating && formik.errors.rating ? "border-red-500" : "border-slate-600"} rounded-lg p-3 text-white focus:outline-none focus:border-[#a0f0a0]`}
            />
            {formik.touched.rating && formik.errors.rating && (
              <p className="text-red-500 text-xs mt-1">
                {formik.errors.rating}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Review
            </label>
            <textarea
              name="text"
              rows={4}
              value={formik.values.text}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`w-full bg-slate-800 border ${formik.touched.text && formik.errors.text ? "border-red-500" : "border-slate-600"} rounded-lg p-3 text-white focus:outline-none focus:border-[#a0f0a0]`}
              placeholder="What did you think of this trail?"
            />
            {formik.touched.text && formik.errors.text && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.text}</p>
            )}
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg font-bold text-slate-300 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={formik.isSubmitting}
              className="bg-[#a0f0a0] text-emerald-950 hover:bg-[#8be08b] px-6 py-2 rounded-lg font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {formik.isSubmitting ? "Submitting…" : "Submit Review"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReviewModal;

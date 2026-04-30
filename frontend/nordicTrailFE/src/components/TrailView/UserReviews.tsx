
import type { ReviewData } from "../../types";
import ReviewCard from "./ReviewCard";

const UserReviews = ({ reviews = []}: { reviews: ReviewData[] }) => {

  return (
    <div className="mt-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">User Reviews</h2>
        <span className="text-[#a0f0a0] text-sm font-bold">
          {reviews.length} Total Reviews
        </span>
      </div>

    

      {reviews.length === 0 ? (
        <div className="bg-emerald-950/20 border border-emerald-900/50 rounded-xl p-8 flex flex-col items-center justify-center text-center">
          <p className="text-gray-400 mb-4 text-lg">
            No reviews available for this trail.
          </p>
        </div>
      ) : (
        <div
          className={
            reviews.length > 2
              ? "max-h-96 overflow-y-auto pr-4 -mr-4 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-emerald-900 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-emerald-700"
              : ""
          }
        >
          <div className="space-y-4">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      )}
      
      
    </div>
  );
};

export default UserReviews;

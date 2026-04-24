import React from "react";
import type { ReviewData } from "../../types";
import ReviewCard from "./ReviewCard";


const UserReviews = ({ reviews = []}: { reviews: ReviewData[] }) => {
//TODO axios call hier adhv trailid om reviews op te vragen
  const displayReviews = reviews;

  return (
    <div className="mt-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">User Reviews</h2>
        <span className="text-[#a0f0a0] text-sm font-bold">
          {displayReviews.length} Total Reviews
        </span>
      </div>

      <div
        className={
          reviews?.length > 2
            ? "max-h-96 overflow-y-auto pr-4 -mr-4 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-emerald-900 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-emerald-700"
            : ""
        }
      >
        <div className="space-y-4">
          {displayReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserReviews;

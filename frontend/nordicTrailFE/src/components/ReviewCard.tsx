import React from "react";
import { IoMdStar, IoMdStarHalf, IoMdStarOutline } from "react-icons/io";
import type { ReviewData } from "../types";

// We exporteren de interface zodat UserReviews.tsx deze ook kan gebruiken


const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex text-amber-400 text-lg">
      {[...Array(5)].map((_, index) => {
        const starValue = index + 1;

        if (rating >= starValue) {
          return <IoMdStar key={index} />;
        } else if (rating >= starValue - 0.5) {
          return <IoMdStarHalf key={index} />;
        } else {
          return <IoMdStarOutline key={index} className="text-slate-600" />;
        }
      })}
    </div>
  );
};


const ReviewCard = ({ review }: { review: ReviewData }) => {
  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${review.avatarBg}`}
          >
            {review.initials}
          </div>
          <div>
            <div className="text-white font-bold text-sm">{review.name}</div>
            <div className="text-slate-500 text-xs">{review.date}</div>
          </div>
        </div>

        <StarRating rating={review.rating} />
      </div>
      <p className="text-slate-300 text-sm italic">"{review.comment}"</p>
    </div>
  );
};

export default ReviewCard;

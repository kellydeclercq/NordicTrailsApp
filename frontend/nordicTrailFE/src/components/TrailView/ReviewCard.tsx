
import { IoMdStar, IoMdStarOutline } from "react-icons/io";
import type { ReviewData } from "../../types";



const StarRating = ({ rating }: { rating: number }) => {
  // Create an array of 5 elements and fill it based on the rating
  // underscore is used to ignore the value of the element
  return (
    <div className="flex text-amber-400 text-lg">
      {[...Array(5)].map((_, index) =>
        rating >= index + 1 ? (
          <IoMdStar key={index} />
        ) : (
          <IoMdStarOutline key={index} className="text-slate-600" />
        ),
      )}
    </div>
  );
};


const ReviewCard = ({ review }: { review: ReviewData }) => {
  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div>
            <div className="text-white font-bold text-sm">{review.userDisplayName}</div>
            <div className="text-slate-500 text-xs">{review.CreatedAt}</div>
          </div>
        </div>

        <StarRating rating={review.rating} />
      </div>
      <p className="text-slate-300 text-sm italic">"{review.text}"</p>
    </div>
  );
};

export default ReviewCard;

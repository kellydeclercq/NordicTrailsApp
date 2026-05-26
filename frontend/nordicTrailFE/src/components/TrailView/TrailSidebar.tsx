import { useState } from "react";
import { Link, NavLink } from "react-router";
import { IoIosAddCircle } from "react-icons/io";

import type { CampingSpot, ReviewData } from "../../types";
import { GiCampingTent } from "react-icons/gi";
import { IoLocationOutline } from "react-icons/io5";
import UserReviews from "./UserReviews";
import CampingCard from "./CampingCard";
import PremiumPaywall from "./PremiumPaywall";
import ReviewModal from "./ReviewModal";

interface TrailSidebarProps {
  campingSpots: CampingSpot[];
  reviews: ReviewData[];
  trailId: number;
}

const TrailSidebar = ({ campingSpots, reviews, trailId }: TrailSidebarProps) => {
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false); //state to control review modal visibility, will rerender the component when the state changes
  
  
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-white font-bold mb-4 flex items-center gap-2">
          <span className="text-[#a0f0a0]">
            <IoLocationOutline></IoLocationOutline>
          </span>{" "}
          Trail Location
        </h3>
        <PremiumPaywall trailId={trailId}></PremiumPaywall>
      </div>

      <div>
        <h3 className="text-white font-bold mb-4 flex items-center gap-2">
          <span className="text-[#a0f0a0]">
            <GiCampingTent></GiCampingTent>
          </span>{" "}
          Nearby Camping
        </h3>

        <div
          className={
            campingSpots.length > 4
              ? "max-h-96 overflow-y-auto pr-4 -mr-4 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-emerald-900 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-emerald-700"
              : ""
          }
        >
          {campingSpots && campingSpots.length > 0 ? (
            <div className="space-y-3">
              {campingSpots.map((camping) => (
                <Link
                  key={camping.campingSpotId}
                  to={`/campings/${camping.campingSpotId}`}
                  className="block"
                >
                  <CampingCard                
                    camping={camping}                       
                  />
                </Link>
              ))}
            </div>
          ) : (
            <div className="p-4 border border-slate-800 border-dashed rounded-xl text-center">
              <p className="text-slate-500 text-sm">
                No campspots found on this trail!
              </p>
            </div>
          )}
        </div>

        <NavLink
          className="w-full mt-4 py-3 rounded-full border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors text-sm font-bold flex items-center justify-center gap-2"
          to={`campingspots/create`}
        >
          <IoIosAddCircle className="text-2xl" />
          New campingSpot
        </NavLink>

        <UserReviews reviews={reviews} />

        <button
          onClick={() => setIsReviewModalOpen(true)}
          className="w-full mt-4 py-3 rounded-full border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors text-sm font-bold flex items-center justify-center gap-2"
        >
          <IoIosAddCircle className="text-2xl" />
          Add Your Review
        </button>
      </div>

      <ReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        trailId={trailId}
      />
    </div>
  );
};

export default TrailSidebar;



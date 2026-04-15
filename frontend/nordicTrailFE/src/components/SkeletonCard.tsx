import React from "react";

const SkeletonCard = () => {
  return (
    <div className="relative h-[340px] rounded-2xl overflow-hidden bg-slate-800/40 animate-pulse border border-slate-700/30">
      <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col gap-3">
        <div className="flex gap-2">
          <div className="h-6 w-20 bg-slate-700/50 rounded"></div>
          <div className="h-6 w-16 bg-slate-700/50 rounded"></div>
        </div>
        <div className="h-8 w-3/4 bg-slate-700/50 rounded mt-1"></div>
        <div className="h-4 w-full bg-slate-700/50 rounded mt-1"></div>
        <div className="h-4 w-4/5 bg-slate-700/50 rounded"></div>
        <div className="h-4 w-24 bg-slate-700/50 rounded mt-3"></div>
      </div>
    </div>
  );
};

export default SkeletonCard;

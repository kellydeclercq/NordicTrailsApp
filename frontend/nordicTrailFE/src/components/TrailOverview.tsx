import { useInfiniteQuery } from "@tanstack/react-query";
import { trailAxios } from "../api/trailApi";
import type { Trail } from "../types";
import TrailSmallDetails from "./TrailSmallDetails";
import SkeletonCard from "./SkeletonCard";

const TrailOverview = () => {
  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage} = useInfiniteQuery({
        queryKey: ["trails"],
        initialPageParam: 1,
        queryFn: ({ pageParam }) => {
          return trailAxios.get<Trail[]>(`/trails?page=${pageParam}&pageSize=8`);
        },
        getNextPageParam: (lastPage, allPages) => {
          if (!lastPage.data || lastPage.data.length < 8)  { 
              return undefined; // zet hasNextPage op false
          }
          return allPages.length + 1;
        },
  });

  const allTrails = data?.pages.flatMap((page) => page.data) || [];

  return (
    <div className="w-full p-4 md:p-8 flex justify-center">
      <div className="w-full max-w-7xl bg-[#0a0f1a] rounded-[2.5rem] shadow-2xl border border-slate-800 p-6 md:p-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Discover Trails
            </h2>
            <p className="text-slate-400 mt-2 text-sm">
              Find your perfect adventure in the wilderness!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {isLoading &&
            Array.from({ length: 8 }).map((_, index) => (
              <SkeletonCard key={`initial-${index}`} />
            ))}

          {!isLoading && isError && (
            <div className="col-span-full p-8 text-center bg-red-950/30 border border-red-900 rounded-2xl">
              <p className="text-red-400">
                Error while loading: {error.message}
              </p>
            </div>
          )}

          {!isLoading && !isError && allTrails.length === 0 && (
            <div className="col-span-full p-8 text-center border border-slate-800 border-dashed rounded-2xl">
              <p className="text-slate-500">No trails found!</p>
            </div>
          )}

          {!isLoading &&
            !isError &&
            allTrails.map((tr) => (
              <TrailSmallDetails key={tr.trailId} {...tr} />
            ))}

          {isFetchingNextPage &&
            Array.from({ length: 4 }).map((_, index) => (
              <SkeletonCard key={`fetching-${index}`} />
            ))}
        </div>

        {/* CONDITIONELE WEERGAVE VOOR DE KNOP OF HET EINDE */}
        <div className="mt-12 flex justify-center">
          {!isLoading && hasNextPage && (
            <button
              onClick={() => fetchNextPage()}
              disabled={isFetchingNextPage}
              className="px-8 py-3 bg-[#a0f0a0] hover:bg-green-300 text-[#052e16] font-bold rounded-full transition-all shadow-lg hover:shadow-[#a0f0a0]/20 active:scale-95 disabled:opacity-50 disabled:cursor-wait"
            >
              {isFetchingNextPage ? "Trails zoeken..." : "Laad meer trails"}
            </button>
          )}

          {/*end when there is no more trails*/}
          {!isLoading && !hasNextPage && allTrails.length > 0 && (
            <p className="text-slate-500 text-sm font-medium">
              You've reached the end of the trail map.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrailOverview;

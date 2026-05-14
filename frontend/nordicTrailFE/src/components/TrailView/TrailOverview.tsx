import { useInfiniteQuery } from "@tanstack/react-query";
import { useTrailAxios } from "../../api/trailApi";
import type { DifficultyLevel, Trail } from "../../types";
import TrailSmallDetails from "./TrailSmallDetails";
import SkeletonCard from "../SkeletonCard";
import { useAuth } from "react-oidc-context";

const TrailOverview = ({
  pageLenght,
  viewHeight = 70,
  searchQuery = "",
  minDistance,
  maxDistance,
  level,
}: {
  pageLenght: number;
  viewHeight?: number;
  searchQuery?: string;
  minDistance?: number;
  maxDistance?: number;
  level?: DifficultyLevel;
}) => {
  const axiosInstance = useTrailAxios();
  const auth = useAuth();

  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["trails", pageLenght, searchQuery, minDistance, maxDistance, level],
    initialPageParam: 1,
    queryFn: async ({ pageParam }) => {
      const params = new URLSearchParams({
        page: String(pageParam),
        pageSize: String(pageLenght),
          });
          if (searchQuery) params.set("search", encodeURIComponent(searchQuery));
          if (minDistance) params.set("minDistance", String(minDistance));
          if (maxDistance) params.set("maxDistance", String(maxDistance));
          if (level) params.set("level", level);

       const response = await axiosInstance.get<Trail[]>(
         `/trails?${params.toString()}`,
       );
      return response.data;
    },
    getNextPageParam: (lastPage, allPages) => {
      if (!lastPage || lastPage.length < pageLenght) {
        return undefined;
      }
      return allPages.length + 1;
    },
    enabled: !!auth.isAuthenticated,
  });

  const allTrails = data?.pages.flatMap((page) => page) || []; //zoals selectmany in c# maar dan in js,
  //  pakken alle pagina's en halen daar de data uit en maken er 1 grote array van

  return (
    <div className="w-full p-4 md:p-8 flex justify-center">
      <div className="w-full max-w-7xl bg-[#0a0f1a] rounded-[2.5rem] shadow-2xl border border-slate-800 p-6 md:p-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Discover Trails
            </h2>
            <p className="text-slate-400 mt-2 text-sm">
              Find your perfect adventure in the wilderness!
            </p>
          </div>
        </div>
        <div
          className="overflow-y-auto pr-4 -mr-4 [&::-webkit-scrollbar]:w-2.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-emerald-900 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-emerald-700"
          style={{ maxHeight: `${viewHeight}vh` }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-4">
            {isLoading &&
              Array.from({ length: pageLenght }).map((_, index) => (
                <SkeletonCard key={`initial-${index}`} />
              ))}

              {/*TODO dit specifiëren met statuscodes!*/}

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

          <div className="mt-8 mb-6 flex justify-center">
            {!isLoading && hasNextPage && (
              <button
                onClick={() => fetchNextPage()}
                disabled={isFetchingNextPage}
                className="px-8 py-3 bg-[#a0f0a0] hover:bg-green-300 text-[#052e16] font-bold rounded-full transition-all shadow-lg hover:shadow-[#a0f0a0]/20 active:scale-95 disabled:opacity-50 disabled:cursor-wait"
              >
                {isFetchingNextPage ? "Trails zoeken..." : "Laad meer trails"}
              </button>
            )}

            {!isLoading && !hasNextPage && allTrails.length > 0 && (
              <p className="text-slate-500 text-sm font-medium pb-4">
                You've reached the end of the trail map.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrailOverview;

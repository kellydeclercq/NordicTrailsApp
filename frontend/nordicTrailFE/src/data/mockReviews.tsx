import type { ReviewData } from "../types";

export const mockReviews: ReviewData[] = [
  {
    id: 1,
    initials: "JS",
    name: "Jasper Simons",
    date: "2 days ago",
    rating: 5,
    comment:
      "Unbelievable views at sunrise. The fog in the valley was magical. The paths are well maintained but watch out for the loose sand sections.",
    avatarBg: "bg-slate-700",
  },
  {
    id: 2,
    initials: "MK",
    name: "Mila de Kroon",
    date: "1 week ago",
    rating: 4.5,
    comment:
      "A bit more elevation than I expected for this region! Great trail, moderate is a fair rating. Don't forget your water.",
    avatarBg: "bg-green-900 text-[#a0f0a0]",
  },
  {
    id: 3,
    initials: "JD",
    name: "John Doe",
    date: "3 weeks ago",
    rating: 3,
    comment: "Nice trail, but it was a bit crowded during the weekend.",
    avatarBg: "bg-amber-900 text-amber-400",
  },
];

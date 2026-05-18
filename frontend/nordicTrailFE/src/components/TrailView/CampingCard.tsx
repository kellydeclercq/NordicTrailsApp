// components/CampingCard.tsx
import type { CampingSpot } from "../../types";

interface CampingCardProps {
  camping: CampingSpot;
  isSelected?: boolean;
  onClick?: () => void;
}

const url = import.meta.env.VITE_BLOB_IMAGES_URL;

const CampingCard = ({ camping, isSelected, onClick }: CampingCardProps) => {
  const imageUrl =
    camping.photoIds?.length > 0
      ? `${url}/${camping.photoIds[0]}`
      : "https://via.placeholder.com/150/111827/a0f0a0?text=No+Image";

  return (
    <div
      onClick={onClick}
      className={`flex gap-4 items-center bg-[#111827] border p-3 rounded-2xl transition-all cursor-pointer 
        ${isSelected ? "border-emerald-500 ring-1 ring-emerald-500 bg-emerald-950/20" : "border-slate-800 hover:border-slate-600"}`}
    >
      <img
        src={imageUrl}
        alt={camping.name}
        className="w-16 h-16 rounded-xl object-cover"
      />
      <div className="flex-1 text-left">
        <h4 className="text-white font-bold text-sm leading-tight">
          {camping.name}
        </h4>
        <p className="text-slate-400 text-xs mt-1 truncate">
          {camping.addressStreet} {camping.addressHouseNumber}
        </p>
        <div className="flex items-center gap-1 mt-1 text-amber-400 text-xs font-bold">
          ★ 4.8{" "}
          <span className="text-slate-500 font-normal ml-1">
            ({camping.campingType})
          </span>
        </div>
      </div>
    </div>
  );
};

export default CampingCard;

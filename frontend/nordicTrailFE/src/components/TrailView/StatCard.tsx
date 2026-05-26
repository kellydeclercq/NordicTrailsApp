import { type ReactNode } from "react";

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
}

//card for stats on the trail view page
const StatCard = ({ icon, label, value }: StatCardProps) => {
  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl p-4 flex flex-col gap-1">
      <div className="text-[#a0f0a0] text-xl mb-1">{icon}</div>
      <div className="text-slate-400 text-[10px] font-bold tracking-wider uppercase">
        {label}
      </div>
      <div className="text-white text-lg font-semibold">{value}</div>
    </div>
  );
};

export default StatCard;

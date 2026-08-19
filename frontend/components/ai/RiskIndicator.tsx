import { getRiskColorClass } from "@/lib/utils";

interface RiskIndicatorProps {
  score: number;
  level: string;
}

export function RiskIndicator({ score, level }: RiskIndicatorProps) {
  const colors = getRiskColorClass(level);

  return (
    <div className={`flex items-center gap-3 rounded-xl p-3 border ${colors.bg} ${colors.border}`}>
      <div className={`flex h-10 w-10 items-center justify-center rounded-lg font-black text-sm text-white ${colors.badge}`}>
        {score}
      </div>
      <div>
        <span className="text-[10px] uppercase font-bold text-purple-400 block">Risk Rating</span>
        <span className={`text-xs font-extrabold uppercase ${colors.text}`}>{level}</span>
      </div>
    </div>
  );
}

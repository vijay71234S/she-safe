import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  colorClass?: string;
}

export function StatCard({ title, value, subtitle, icon: Icon, colorClass = "text-fuchsia-400" }: StatCardProps) {
  return (
    <div className="glass-panel glass-panel-hover rounded-2xl p-5 border border-purple-800/30">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-purple-300/80">{title}</span>
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-900/40 border border-purple-700/30">
          <Icon className={`h-5 w-5 ${colorClass}`} />
        </div>
      </div>
      <div className="text-2xl font-black text-white tracking-tight">{value}</div>
      {subtitle && <p className="mt-1 text-[11px] text-purple-400/70">{subtitle}</p>}
    </div>
  );
}

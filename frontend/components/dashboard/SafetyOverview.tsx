"use client";

import { Shield, MapPin, Lightbulb, CheckCircle2 } from "lucide-react";
import { useSafetyScore } from "@/hooks/useSafetyScore";
import { useLocation } from "@/hooks/useLocation";

export function SafetyOverview() {
  const { location } = useLocation();
  const { scoreData } = useSafetyScore(location.latitude, location.longitude);

  return (
    <div className="glass-panel rounded-2xl p-5 border border-purple-800/30">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Shield className="h-5 w-5 text-fuchsia-400" />
          <span>Current Location Safety Overview</span>
        </h3>
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
          {scoreData.risk_level}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl bg-slate-900/60 p-3 border border-purple-900/40">
          <span className="text-[10px] text-purple-400 uppercase font-bold block">Current Lat/Lng</span>
          <span className="text-xs font-mono font-bold text-white">
            {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
          </span>
        </div>

        <div className="rounded-xl bg-slate-900/60 p-3 border border-purple-900/40">
          <span className="text-[10px] text-purple-400 uppercase font-bold block">Safety Score Index</span>
          <span className="text-xl font-black text-fuchsia-400">{scoreData.score} / 100</span>
        </div>

        <div className="rounded-xl bg-slate-900/60 p-3 border border-purple-900/40">
          <span className="text-[10px] text-purple-400 uppercase font-bold block">Police Distance</span>
          <span className="text-xs font-bold text-emerald-300">{scoreData.police_distance_km} km away</span>
        </div>
      </div>
    </div>
  );
}

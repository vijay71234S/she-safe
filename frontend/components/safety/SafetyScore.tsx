"use client";

import { Shield, Info, Lightbulb, Users, ShieldAlert } from "lucide-react";
import { getRiskColorClass } from "@/lib/utils";

interface SafetyScoreProps {
  score?: number;
  riskLevel?: string;
  recommendations?: string[];
  policeDistanceKm?: number;
}

export function SafetyScore({
  score = 82,
  riskLevel = "Low Risk",
  recommendations = [
    "High street lighting density along main avenue.",
    "Multiple verified safe businesses and emergency panic posts within 500m.",
  ],
  policeDistanceKm = 0.5,
}: SafetyScoreProps) {
  const colors = getRiskColorClass(riskLevel);

  return (
    <div className="glass-panel rounded-2xl p-6 border border-purple-800/30">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Shield className="h-5 w-5 text-fuchsia-400" />
            <span>Real-Time Safety Score</span>
          </h3>
          <p className="text-xs text-purple-300/70">
            Platform-generated risk index for current location
          </p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase border ${colors.badge}`}>
          {riskLevel}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        {/* Score Gauge Display */}
        <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-900/80 border border-purple-900/40">
          <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-4 border-purple-900 bg-purple-950/60 shadow-inner">
            <span className={`text-4xl font-black ${colors.text}`}>{score}</span>
            <span className="absolute bottom-3 text-[10px] uppercase font-bold text-purple-400/80">
              / 100
            </span>
          </div>
          <span className="mt-2 text-xs font-semibold text-purple-300">Safety Rating Index</span>
        </div>

        {/* Safety Indicators & Recommendations */}
        <div className="md:col-span-2 space-y-3">
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="flex items-center gap-2 rounded-lg bg-slate-900/60 p-2.5 border border-purple-900/40">
              <Lightbulb className="h-4 w-4 text-amber-400" />
              <div>
                <span className="text-[10px] text-purple-400 block">Lighting Rating</span>
                <span className="font-bold text-white">8 / 10 (Good)</span>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-lg bg-slate-900/60 p-2.5 border border-purple-900/40">
              <Users className="h-4 w-4 text-indigo-400" />
              <div>
                <span className="text-[10px] text-purple-400 block">Crowd Density</span>
                <span className="font-bold text-white">7 / 10 (Active)</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-purple-950/50 p-3 border border-purple-800/30 text-xs space-y-1">
            <p className="font-bold text-purple-200 flex items-center gap-1.5">
              <Info className="h-3.5 w-3.5 text-fuchsia-400" />
              <span>Safety Advice:</span>
            </p>
            <ul className="list-disc list-inside text-purple-300/80 space-y-1 pl-1">
              {recommendations.map((rec, i) => (
                <li key={i}>{rec}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

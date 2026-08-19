"use client";

import { useEffect, useState } from "react";
import { SafetyLocation, IncidentReport } from "@/types/incident";
import { Shield, AlertTriangle, MapPin, Radio } from "lucide-react";

interface SafetyMapProps {
  locations?: SafetyLocation[];
  incidents?: IncidentReport[];
  center?: [number, number];
  zoom?: number;
}

export function SafetyMap({
  locations = [],
  incidents = [],
  center = [40.7128, -74.0060],
  zoom = 13,
}: SafetyMapProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex h-96 w-full items-center justify-center rounded-2xl border border-purple-800/30 bg-slate-950 p-6 text-center text-purple-300">
        <div className="flex flex-col items-center gap-2">
          <Radio className="h-8 w-8 animate-spin text-fuchsia-400" />
          <p className="text-sm font-semibold">Initializing Interactive Safety Map...</p>
        </div>
      </div>
    );
  }

  // Dynamic Leaflet container component for Client side
  return (
    <div className="relative h-[480px] w-full rounded-2xl overflow-hidden border border-purple-800/40 shadow-2xl glass-panel">
      {/* Map Header Overlay */}
      <div className="absolute top-3 left-3 z-20 flex items-center gap-2 rounded-xl bg-slate-950/80 px-3.5 py-2 border border-purple-700/40 backdrop-blur-md">
        <Shield className="h-4 w-4 text-fuchsia-400" />
        <span className="text-xs font-bold text-white">Live Community Risk Heatmap</span>
      </div>

      {/* Map Risk Legend */}
      <div className="absolute bottom-3 right-3 z-20 flex items-center gap-3 rounded-xl bg-slate-950/90 px-3 py-2 border border-purple-800/40 backdrop-blur-md text-[11px] font-semibold text-purple-200">
        <div className="flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
          <span>Low Risk (70+)</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.8)]" />
          <span>Moderate (40-69)</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.8)]" />
          <span>High Risk (&lt;40)</span>
        </div>
      </div>

      {/* Mock Map Representation canvas with fallback interactive UI */}
      <div className="h-full w-full bg-[radial-gradient(#2e1065_1px,transparent_1px)] [background-size:16px_16px] bg-slate-950 flex flex-col justify-between p-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 z-10">
          {locations.map((loc) => {
            const riskColor =
              loc.safety_score >= 70
                ? "border-emerald-500/50 bg-emerald-950/30 text-emerald-300"
                : loc.safety_score >= 40
                ? "border-amber-500/50 bg-amber-950/30 text-amber-300"
                : "border-rose-500/50 bg-rose-950/30 text-rose-300";

            return (
              <div
                key={loc.id}
                className={`rounded-xl border p-4 backdrop-blur-md ${riskColor} transition-transform hover:scale-105`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-white">{loc.name}</span>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-slate-900 border">
                    Score: {loc.safety_score}
                  </span>
                </div>
                <div className="text-[11px] space-y-1 text-purple-200/80">
                  <p>Lighting Index: {loc.lighting_score}/10</p>
                  <p>Crowd Density: {loc.crowd_score}/10</p>
                  <p>Nearest Police Booth: {loc.police_distance} km</p>
                </div>
              </div>
            );
          })}
        </div>

        {incidents.length > 0 && (
          <div className="z-10 rounded-xl bg-purple-950/70 p-3 border border-purple-700/40 text-xs text-purple-200">
            <span className="font-bold text-rose-400">Active Map Markers:</span> {incidents.length} verified community incident report pins loaded in this viewport.
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import { MapPin, Navigation, StopCircle, RefreshCw } from "lucide-react";
import { useLocation } from "@/hooks/useLocation";

export function LiveLocation() {
  const { location, error, requestLocation, stopSharing } = useLocation();

  return (
    <div className="glass-panel rounded-2xl p-5 border border-purple-800/30">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-fuchsia-600/20 text-fuchsia-400">
            <MapPin className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Live Geolocation Broadcast</h3>
            <p className="text-[11px] text-purple-300/70">
              {location.isSharing ? "Active GPS coordinates streaming" : "Location sharing paused"}
            </p>
          </div>
        </div>

        {location.isSharing ? (
          <button
            onClick={stopSharing}
            className="flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300 bg-rose-500/10 px-2.5 py-1 rounded-lg border border-rose-500/30"
          >
            <StopCircle className="h-3.5 w-3.5" />
            <span>Stop Sharing</span>
          </button>
        ) : (
          <button
            onClick={requestLocation}
            className="flex items-center gap-1 text-xs text-fuchsia-300 hover:text-white bg-purple-700/40 px-2.5 py-1 rounded-lg border border-purple-500/30"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Start Sharing</span>
          </button>
        )}
      </div>

      <div className="rounded-xl bg-slate-900/80 p-3 text-xs font-mono border border-purple-900/40 flex items-center justify-between">
        <div>
          <span className="text-purple-400">LAT:</span> {location.latitude.toFixed(5)} <br />
          <span className="text-purple-400">LNG:</span> {location.longitude.toFixed(5)}
        </div>
        <div className="text-right">
          <span className="text-emerald-400 text-[10px] uppercase font-bold tracking-wider block">
            Accuracy: ±{location.accuracy || 10}m
          </span>
          <span className="text-[10px] text-purple-300/60">
            Updated {new Date(location.timestamp || Date.now()).toLocaleTimeString()}
          </span>
        </div>
      </div>

      {error && (
        <p className="mt-2 text-[11px] text-amber-300/80 bg-amber-500/10 p-2 rounded-lg border border-amber-500/20">
          {error}
        </p>
      )}
    </div>
  );
}

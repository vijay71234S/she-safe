"use client";

import { useState } from "react";
import { Settings, Shield, Bell, Lock, Key, CheckCircle2 } from "lucide-react";

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);
  const [sosNotify, setSosNotify] = useState(true);
  const [anonMode, setAnonMode] = useState(false);
  const [mapboxToken, setMapboxToken] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-purple-800/40">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <Settings className="h-6 w-6 text-purple-400" />
          <span>Platform Settings & API Configurations</span>
        </h1>
        <p className="text-xs text-purple-300/80 mt-1">
          Manage privacy toggles, notification broadcasts, and Mapbox / SMS gateway credentials.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="glass-panel rounded-2xl p-6 border border-purple-800/30 space-y-4 text-xs">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Lock className="h-4 w-4 text-fuchsia-400" />
            <span>Privacy & Emergency Controls</span>
          </h3>

          <label className="flex items-center justify-between rounded-xl bg-slate-900/60 p-3 border border-purple-900/40 cursor-pointer">
            <div>
              <span className="font-semibold text-white block">Auto SOS Contact Broadcast</span>
              <span className="text-[10px] text-purple-300/70">Send browser geolocation pin automatically when SOS is activated</span>
            </div>
            <input
              type="checkbox"
              checked={sosNotify}
              onChange={(e) => setSosNotify(e.target.checked)}
              className="rounded accent-fuchsia-600 h-4 w-4"
            />
          </label>

          <label className="flex items-center justify-between rounded-xl bg-slate-900/60 p-3 border border-purple-900/40 cursor-pointer">
            <div>
              <span className="font-semibold text-white block">Default Anonymous Reporting</span>
              <span className="text-[10px] text-purple-300/70">Hide user profile by default on public incident submissions</span>
            </div>
            <input
              type="checkbox"
              checked={anonMode}
              onChange={(e) => setAnonMode(e.target.checked)}
              className="rounded accent-fuchsia-600 h-4 w-4"
            />
          </label>
        </div>

        <div className="glass-panel rounded-2xl p-6 border border-purple-800/30 space-y-4 text-xs">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Key className="h-4 w-4 text-fuchsia-400" />
            <span>External API Service Keys</span>
          </h3>

          <div>
            <label className="block text-purple-300 font-medium mb-1">Mapbox Access Token (Optional custom map provider)</label>
            <input
              type="password"
              value={mapboxToken}
              onChange={(e) => setMapboxToken(e.target.value)}
              placeholder="pk.eyJ1..."
              className="w-full rounded-xl bg-slate-900 border border-purple-800/50 px-3 py-2.5 text-white placeholder-purple-400/50 focus:outline-none focus:border-fuchsia-500"
            />
            <p className="text-[10px] text-purple-400/60 mt-1">
              Leave blank to use default open-access OpenStreetMap tiles.
            </p>
          </div>
        </div>

        {saved && (
          <div className="rounded-xl bg-emerald-950/40 p-3 border border-emerald-500/40 text-xs text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span>Settings saved successfully.</span>
          </div>
        )}

        <button
          type="submit"
          className="rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-6 py-3 text-xs font-bold text-white shadow-lg hover:opacity-90 transition-opacity"
        >
          Save Configuration
        </button>
      </form>
    </div>
  );
}

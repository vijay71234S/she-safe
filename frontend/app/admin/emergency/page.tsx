"use client";

import { AlertTriangle, Radio, CheckCircle } from "lucide-react";

export default function AdminEmergencyPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-red-500/40 bg-gradient-to-b from-red-950/40 via-slate-950 to-slate-950 p-6">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <AlertTriangle className="h-6 w-6 text-red-400 animate-pulse" />
          <span>Active Emergency Events Command Center</span>
        </h1>
        <p className="text-xs text-red-200/80 mt-1">
          Monitor live SOS triggers across all registered regional users.
        </p>
      </div>

      <div className="glass-panel rounded-2xl p-5 border border-red-500/30 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-red-400 flex items-center gap-2">
            <Radio className="h-4 w-4 animate-spin" />
            Live SOS Event #SOS-8921
          </span>
          <span className="px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase bg-red-600 text-white">
            ACTIVE
          </span>
        </div>

        <div className="text-xs text-purple-200 space-y-1">
          <p><strong>User:</strong> Elena Rostova (+1 555-019-2834)</p>
          <p><strong>Coordinates:</strong> 40.7128, -74.0060 (Central Transit Plaza)</p>
          <p><strong>Triggered At:</strong> Just Now</p>
        </div>

        <div className="flex gap-2 pt-2">
          <button className="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500">
            Dispatch Regional Partner NGO
          </button>
          <button className="rounded-lg bg-slate-900 border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-200">
            Mark Resolved
          </button>
        </div>
      </div>
    </div>
  );
}

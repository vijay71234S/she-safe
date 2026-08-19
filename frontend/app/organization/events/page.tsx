"use client";

import { Calendar, Plus } from "lucide-react";

export default function OrgEventsPage() {
  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-emerald-500/40 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Calendar className="h-6 w-6 text-emerald-400" />
            <span>Community Events & Workshops</span>
          </h1>
          <p className="text-xs text-purple-300/80 mt-1">Publish self-defense workshops and community awareness rallies.</p>
        </div>
        <button className="flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-500">
          <Plus className="h-4 w-4" />
          <span>Publish Event</span>
        </button>
      </div>

      <div className="glass-panel rounded-xl p-4 border border-purple-800/30 text-xs text-purple-300">
        Free Self-Defense Workshop • Sept 15 @ Central Transit Community Center
      </div>
    </div>
  );
}

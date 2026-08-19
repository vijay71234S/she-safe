"use client";

import { useState, useEffect } from "react";
import { SafetyMap } from "@/components/safety/SafetyMap";
import { SafetyScore } from "@/components/safety/SafetyScore";
import { SafeRoute } from "@/components/safety/SafeRoute";
import { IncidentReport, SafetyLocation } from "@/types/incident";
import { getIncidents } from "@/services/incidentService";
import { getSafetyLocations } from "@/services/safetyService";
import { MapPin, Filter, Search } from "lucide-react";

export default function SafetyMapPage() {
  const [incidents, setIncidents] = useState<IncidentReport[]>([]);
  const [locations, setLocations] = useState<SafetyLocation[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getIncidents().then(setIncidents);
    getSafetyLocations().then(setLocations);
  }, []);

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-purple-800/40">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-white flex items-center gap-2">
              <MapPin className="h-6 w-6 text-fuchsia-400" />
              <span>Interactive Safety Map & Risk Heatmap</span>
            </h1>
            <p className="text-xs text-purple-300/80 mt-1">
              Color-coded risk zones (🟢 Low Risk | 🟡 Moderate Risk | 🔴 High Risk), verified incident pins & safe routes.
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-purple-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search area or address..."
              className="w-full rounded-xl bg-slate-900 border border-purple-800/50 pl-9 pr-3 py-2 text-xs text-white placeholder-purple-400/50 focus:outline-none focus:border-fuchsia-500"
            />
          </div>
        </div>
      </div>

      <SafetyMap locations={locations} incidents={incidents} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SafetyScore />
        <SafeRoute />
      </div>
    </div>
  );
}

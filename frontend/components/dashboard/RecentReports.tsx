"use client";

import { useEffect, useState } from "react";
import { IncidentReport } from "@/types/incident";
import { getIncidents } from "@/services/incidentService";
import { ReportCard } from "../reports/ReportCard";
import { ShieldAlert } from "lucide-react";

export function RecentReports() {
  const [incidents, setIncidents] = useState<IncidentReport[]>([]);

  useEffect(() => {
    getIncidents().then(setIncidents);
  }, []);

  return (
    <div className="glass-panel rounded-2xl p-5 border border-purple-800/30 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 text-rose-400" />
          <span>Recent Verified Community Reports</span>
        </h3>
      </div>

      <div className="space-y-3">
        {incidents.slice(0, 3).map((report) => (
          <ReportCard key={report.id} report={report} />
        ))}
      </div>
    </div>
  );
}

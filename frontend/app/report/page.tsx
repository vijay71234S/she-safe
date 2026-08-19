"use client";

import { IncidentForm } from "@/components/reports/IncidentForm";
import { RecentReports } from "@/components/dashboard/RecentReports";
import { ShieldAlert } from "lucide-react";

export default function ReportPage() {
  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-purple-800/40">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <ShieldAlert className="h-6 w-6 text-rose-400" />
          <span>Incident Reporting Portal</span>
        </h1>
        <p className="text-xs text-purple-300/80 mt-1">
          Submit community incident reports confidentially or anonymously to help keep women safe.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <IncidentForm />
        </div>
        <div>
          <RecentReports />
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { HeartHandshake, CheckCircle } from "lucide-react";

export default function OrgIncidentsPage() {
  const [requests, setRequests] = useState([
    { id: "sr-1", user: "Confidential User", category: "Counseling & Emergency Shelter", status: "pending" },
    { id: "sr-2", user: "Confidential User", category: "Pro-Bono Legal Assistance", status: "in_progress" },
  ]);

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-emerald-500/40">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <HeartHandshake className="h-6 w-6 text-emerald-400" />
          <span>Assigned Support Requests & Cases</span>
        </h1>
        <p className="text-xs text-purple-300/80 mt-1">Review confidential support cases assigned to your NGO team.</p>
      </div>

      <div className="space-y-3">
        {requests.map((r) => (
          <div key={r.id} className="glass-panel rounded-xl p-4 border border-purple-800/30 flex items-center justify-between text-xs">
            <div>
              <span className="font-bold text-white block">{r.category}</span>
              <span className="text-purple-300/70">{r.user} • Status: {r.status}</span>
            </div>
            <button className="px-3 py-1.5 rounded-lg bg-emerald-600 font-bold text-white hover:bg-emerald-500">
              Update Case Status
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

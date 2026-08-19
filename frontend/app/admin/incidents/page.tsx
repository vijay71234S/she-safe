"use client";

import { useState } from "react";
import { ShieldAlert, CheckCircle, XCircle } from "lucide-react";

export default function AdminIncidentsPage() {
  const [incidents, setIncidents] = useState([
    { id: "inc-101", category: "unsafe_area", desc: "Streetlights off along North walkway.", status: "verified" },
    { id: "inc-102", category: "harassment", desc: "Verbal catcalling reported near sub-station.", status: "pending" },
    { id: "inc-103", category: "cybercrime", desc: "Online threat reported on social forum.", status: "pending" },
  ]);

  const updateStatus = (id: string, newStatus: string) => {
    setIncidents(incidents.map((i) => (i.id === id ? { ...i, status: newStatus } : i)));
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-amber-500/40">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <ShieldAlert className="h-6 w-6 text-rose-400" />
          <span>Incident Verification & Moderation Queue</span>
        </h1>
        <p className="text-xs text-purple-300/80 mt-1">
          Review reported incidents, verify community submissions, or mark as rejected.
        </p>
      </div>

      <div className="space-y-3">
        {incidents.map((inc) => (
          <div key={inc.id} className="glass-panel rounded-xl p-4 border border-purple-800/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-bold text-white uppercase text-xs">{inc.category}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                  inc.status === "verified"
                    ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                    : "bg-amber-500/20 text-amber-300 border-amber-500/30"
                }`}>
                  {inc.status}
                </span>
              </div>
              <p className="text-xs text-purple-200/80">{inc.desc}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => updateStatus(inc.id, "verified")}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500"
              >
                <CheckCircle className="h-3.5 w-3.5" />
                <span>Verify</span>
              </button>
              <button
                onClick={() => updateStatus(inc.id, "rejected")}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-500"
              >
                <XCircle className="h-3.5 w-3.5" />
                <span>Reject</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Briefcase, Plus } from "lucide-react";

export default function AdminJobsPage() {
  const [jobs, setJobs] = useState([
    { id: "j1", title: "Junior Software Developer", company: "EmpowerTech Corp", type: "Full-time" },
    { id: "j2", title: "Cybersecurity Analyst Apprentice", company: "SecureHer Solutions", type: "Apprenticeship" },
  ]);

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-amber-500/40 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Briefcase className="h-6 w-6 text-amber-400" />
            <span>Jobs Directory Administration</span>
          </h1>
          <p className="text-xs text-purple-300/80 mt-1">Manage career listings published to the Empowerment Hub.</p>
        </div>
        <button className="flex items-center gap-1 rounded-xl bg-amber-500/20 px-3 py-2 text-xs font-bold text-amber-300 border border-amber-500/30">
          <Plus className="h-4 w-4" />
          <span>Add New Job</span>
        </button>
      </div>

      <div className="space-y-3">
        {jobs.map((j) => (
          <div key={j.id} className="glass-panel rounded-xl p-4 border border-purple-800/30 flex items-center justify-between text-xs">
            <div>
              <h3 className="font-bold text-white text-sm">{j.title}</h3>
              <p className="text-fuchsia-400 font-semibold">{j.company} • {j.type}</p>
            </div>
            <button className="text-rose-400 font-bold hover:underline">Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
}

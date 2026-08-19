"use client";

import { useState } from "react";
import { Building2, CheckCircle2 } from "lucide-react";

export default function AdminOrganizationsPage() {
  const [orgs, setOrgs] = useState([
    { id: "org-1", name: "Grace Hope Foundation", type: "NGO Shelter", verified: true },
    { id: "org-2", name: "Women Legal Collective", type: "Legal Aid", verified: true },
    { id: "org-3", name: "Safe Haven Alliance", type: "Crisis Support", verified: false },
  ]);

  const toggleVerify = (id: string) => {
    setOrgs(orgs.map((o) => (o.id === id ? { ...o, verified: !o.verified } : o)));
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-amber-500/40">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <Building2 className="h-6 w-6 text-amber-400" />
          <span>NGO & Organization Verification Portal</span>
        </h1>
        <p className="text-xs text-purple-300/80 mt-1">
          Approve or revoke verification badges for non-profit partners.
        </p>
      </div>

      <div className="space-y-3">
        {orgs.map((o) => (
          <div key={o.id} className="glass-panel rounded-xl p-4 border border-purple-800/30 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">{o.name}</h3>
              <p className="text-xs text-purple-300/70">{o.type}</p>
            </div>
            <button
              onClick={() => toggleVerify(o.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                o.verified
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                  : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
              }`}
            >
              {o.verified ? "Verified Partner ✓" : "Click to Verify"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

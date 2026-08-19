"use client";

import { useState, useEffect } from "react";
import { NGOOrganization } from "@/types/organization";
import { fetchApi } from "@/lib/api";
import { SupportCard } from "@/components/support/SupportCard";
import { Building2, Search } from "lucide-react";

export default function PublicOrganizationsDirectoryPage() {
  const [orgs, setOrgs] = useState<NGOOrganization[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchApi<NGOOrganization[]>("/organizations")
      .then(setOrgs)
      .catch(() => {
        setOrgs([
          {
            id: "org-1",
            name: "Grace Hope Foundation",
            description: "Providing emergency shelter, counseling, and legal support.",
            type: "NGO Shelter",
            phone: "+1-800-555-SAFE",
            email: "contact@gracehope.org",
            verified: true,
          },
          {
            id: "org-2",
            name: "Women Safety & Rights Legal Collective",
            description: "Pro-bono legal advocacy and representation.",
            type: "Legal Aid",
            phone: "+1-800-555-LEGAL",
            email: "help@womensrightslaw.org",
            verified: true,
          },
        ]);
      });
  }, []);

  const filtered = orgs.filter(
    (o) =>
      o.name.toLowerCase().includes(search.toLowerCase()) ||
      o.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-purple-800/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Building2 className="h-6 w-6 text-amber-400" />
            <span>Verified NGO & Partner Directory</span>
          </h1>
          <p className="text-xs text-purple-300/80 mt-1">
            Browse verified non-profit organizations, domestic shelters, legal collectives, and crisis helplines.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-purple-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search organization or type..."
            className="w-full rounded-xl bg-slate-900 border border-purple-800/50 pl-9 pr-3 py-2 text-xs text-white placeholder-purple-400/50 focus:outline-none focus:border-fuchsia-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((org) => (
          <SupportCard key={org.id} organization={org} />
        ))}
      </div>
    </div>
  );
}

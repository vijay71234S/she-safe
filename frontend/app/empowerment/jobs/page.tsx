"use client";

import { useState, useEffect } from "react";
import { JobListing } from "@/types/empowerment";
import { getJobs } from "@/services/empowermentService";
import { JobCard } from "@/components/empowerment/JobCard";
import { Briefcase, Search } from "lucide-react";

export default function JobsPage() {
  const [jobs, setJobs] = useState<JobListing[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getJobs().then(setJobs);
  }, []);

  const filtered = jobs.filter(
    (j) =>
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-purple-800/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Briefcase className="h-6 w-6 text-fuchsia-400" />
            <span>Women Career & Opportunity Directory</span>
          </h1>
          <p className="text-xs text-purple-300/80 mt-1">
            Curated jobs, engineering apprenticeships, and remote roles for women.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-purple-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search job title or company..."
            className="w-full rounded-xl bg-slate-900 border border-purple-800/50 pl-9 pr-3 py-2 text-xs text-white placeholder-purple-400/50 focus:outline-none focus:border-fuchsia-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}

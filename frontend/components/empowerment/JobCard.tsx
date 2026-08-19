import { JobListing } from "@/types/empowerment";
import { Briefcase, MapPin, DollarSign, ExternalLink } from "lucide-react";

interface JobCardProps {
  job: JobListing;
}

export function JobCard({ job }: JobCardProps) {
  return (
    <div className="glass-panel glass-panel-hover rounded-2xl p-5 border border-purple-800/30 flex flex-col justify-between space-y-4">
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-purple-900/40 text-fuchsia-300 border border-purple-700/40">
            {job.employment_type}
          </span>
          {job.salary_range && (
            <span className="text-xs font-semibold text-emerald-400 flex items-center gap-0.5">
              <DollarSign className="h-3 w-3" />
              {job.salary_range}
            </span>
          )}
        </div>

        <h3 className="text-base font-bold text-white mb-1">{job.title}</h3>
        <p className="text-xs font-semibold text-fuchsia-400 mb-3">{job.company}</p>
        <p className="text-xs text-purple-200/80 leading-relaxed line-clamp-3 mb-3">
          {job.description}
        </p>

        <div className="flex items-center gap-1.5 text-[11px] text-purple-300/70">
          <MapPin className="h-3.5 w-3.5 text-purple-400" />
          <span>{job.location}</span>
        </div>
      </div>

      <a
        href={job.application_url}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full flex items-center justify-center gap-2 rounded-xl bg-purple-800/40 py-2.5 text-xs font-bold text-purple-200 border border-purple-600/30 hover:bg-purple-800 hover:text-white transition-colors"
      >
        <span>Apply Now</span>
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}

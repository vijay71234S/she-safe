import { ScholarshipItem } from "@/types/empowerment";
import { Award, Calendar, ExternalLink } from "lucide-react";

interface ScholarshipCardProps {
  scholarship: ScholarshipItem;
}

export function ScholarshipCard({ scholarship }: ScholarshipCardProps) {
  return (
    <div className="glass-panel glass-panel-hover rounded-2xl p-5 border border-purple-800/30 flex flex-col justify-between space-y-4">
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-rose-950/50 text-rose-300 border border-rose-700/40">
            Grants & Funds
          </span>
          {scholarship.deadline && (
            <span className="text-[11px] font-semibold text-rose-300/90 flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              Deadline: {scholarship.deadline}
            </span>
          )}
        </div>

        <h3 className="text-base font-bold text-white mb-1">{scholarship.title}</h3>
        <p className="text-xs font-semibold text-fuchsia-400 mb-2">{scholarship.provider}</p>
        <p className="text-xs text-purple-200/80 leading-relaxed mb-3">
          {scholarship.description}
        </p>

        <div className="rounded-lg bg-slate-900/60 p-2.5 border border-purple-900/40 text-[11px] text-purple-300">
          <span className="font-semibold text-purple-200">Eligibility:</span> {scholarship.eligibility}
        </div>
      </div>

      <a
        href={scholarship.application_url}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full flex items-center justify-center gap-2 rounded-xl bg-purple-800/40 py-2.5 text-xs font-bold text-purple-200 border border-purple-600/30 hover:bg-purple-800 hover:text-white transition-colors"
      >
        <span>Apply for Grant</span>
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}

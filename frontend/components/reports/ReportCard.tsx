import { IncidentReport } from "@/types/incident";
import { AlertTriangle, Clock, MapPin, CheckCircle, ShieldAlert } from "lucide-react";
import { formatDate, getRiskColorClass } from "@/lib/utils";

interface ReportCardProps {
  report: IncidentReport;
}

export function ReportCard({ report }: ReportCardProps) {
  const colors = getRiskColorClass(report.severity);

  return (
    <div className="glass-panel rounded-xl p-4 border border-purple-800/30 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
          <ShieldAlert className="h-4 w-4 text-fuchsia-400" />
          {report.category.replace("_", " ")}
        </span>
        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${colors.badge}`}>
          {report.status}
        </span>
      </div>

      <p className="text-xs text-purple-200/90 leading-relaxed">
        {report.description}
      </p>

      <div className="flex items-center justify-between text-[11px] text-purple-400/80 border-t border-purple-900/30 pt-2">
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {formatDate(report.incident_time)}
        </span>
        <span className="text-[10px] text-purple-300/60">
          {report.is_anonymous ? "Submitted Anonymously" : "Verified User Report"}
        </span>
      </div>
    </div>
  );
}

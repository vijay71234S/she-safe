import { IncidentReport } from "@/types/incident";
import { AlertCircle, MapPin, Calendar, Clock } from "lucide-react";
import { formatDate, getRiskColorClass } from "@/lib/utils";

interface IncidentMarkerProps {
  incident: IncidentReport;
}

export function IncidentMarker({ incident }: IncidentMarkerProps) {
  const colors = getRiskColorClass(incident.severity);

  return (
    <div className={`rounded-xl border p-4 backdrop-blur-md ${colors.bg} ${colors.border}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
          <AlertCircle className={`h-4 w-4 ${colors.text}`} />
          {incident.category.replace("_", " ")}
        </span>
        <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase border ${colors.badge}`}>
          {incident.severity}
        </span>
      </div>

      <p className="text-xs text-purple-200/90 leading-relaxed mb-3">
        {incident.description}
      </p>

      <div className="flex items-center justify-between text-[10px] text-purple-400/80 border-t border-purple-800/30 pt-2">
        <span className="flex items-center gap-1">
          <Calendar className="h-3 w-3" />
          {formatDate(incident.incident_time)}
        </span>
        <span className="font-mono">
          Lat: {incident.latitude.toFixed(3)}, Lng: {incident.longitude.toFixed(3)}
        </span>
      </div>
    </div>
  );
}

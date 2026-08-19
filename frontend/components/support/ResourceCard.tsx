import { LegalResource } from "@/types/empowerment";
import { BookOpen, ExternalLink, ShieldCheck } from "lucide-react";

interface ResourceCardProps {
  resource: LegalResource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <div className="glass-panel glass-panel-hover rounded-2xl p-5 border border-purple-800/30 flex flex-col justify-between space-y-3">
      <div>
        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-blue-950/60 text-blue-300 border border-blue-600/40 inline-block mb-2">
          {resource.category}
        </span>
        <h3 className="text-sm font-bold text-white mb-2">{resource.title}</h3>
        <p className="text-xs text-purple-200/80 leading-relaxed mb-3">
          {resource.description}
        </p>
      </div>

      {resource.source_url && (
        <a
          href={resource.source_url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs font-bold text-fuchsia-400 hover:text-fuchsia-300"
        >
          <span>View Official Statutory Resource</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      )}
    </div>
  );
}

import { NGOOrganization } from "@/types/organization";
import { Building2, Phone, Mail, Globe, CheckCircle2, ShieldCheck } from "lucide-react";

interface SupportCardProps {
  organization: NGOOrganization;
}

export function SupportCard({ organization }: SupportCardProps) {
  return (
    <div className="glass-panel glass-panel-hover rounded-2xl p-5 border border-purple-800/30 flex flex-col justify-between space-y-4">
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-emerald-950/60 text-emerald-300 border border-emerald-600/40">
            {organization.type}
          </span>
          {organization.verified && (
            <span className="flex items-center gap-1 text-xs font-semibold text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Verified Partner
            </span>
          )}
        </div>

        <h3 className="text-base font-bold text-white mb-2">{organization.name}</h3>
        <p className="text-xs text-purple-200/80 leading-relaxed mb-4">
          {organization.description}
        </p>

        <div className="space-y-1.5 text-xs text-purple-300/80 border-t border-purple-900/30 pt-3">
          {organization.phone && (
            <div className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-fuchsia-400" />
              <span>{organization.phone}</span>
            </div>
          )}
          {organization.email && (
            <div className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 text-purple-400" />
              <span>{organization.email}</span>
            </div>
          )}
        </div>
      </div>

      <button className="w-full flex items-center justify-center gap-2 rounded-xl bg-purple-800/40 py-2.5 text-xs font-bold text-purple-200 border border-purple-600/30 hover:bg-purple-800 hover:text-white transition-colors">
        <ShieldCheck className="h-3.5 w-3.5 text-fuchsia-400" />
        <span>Request NGO Confidential Support</span>
      </button>
    </div>
  );
}

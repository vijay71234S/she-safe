"use client";

import { ShieldCheck, PhoneCall, AlertCircle, Building, Siren } from "lucide-react";

export function EmergencyStatus() {
  return (
    <div className="glass-panel rounded-2xl p-5 border border-purple-800/30 space-y-4">
      <h3 className="text-base font-bold text-white flex items-center gap-2">
        <Siren className="h-4 w-4 text-rose-400" />
        <span>Instant Helpline Direct Actions</span>
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <a
          href="tel:911"
          className="flex items-center gap-3 rounded-xl bg-red-600/20 p-3 border border-red-500/40 text-red-200 hover:bg-red-600/30 transition-colors"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-600 text-white font-black text-sm">
            911
          </div>
          <div>
            <p className="text-xs font-bold text-white">National Police Dispatch</p>
            <p className="text-[11px] text-red-300/80">Immediate law enforcement</p>
          </div>
        </a>

        <a
          href="tel:18007997233"
          className="flex items-center gap-3 rounded-xl bg-purple-900/30 p-3 border border-purple-600/30 text-purple-200 hover:bg-purple-900/50 transition-colors"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-fuchsia-600 text-white">
            <PhoneCall className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-white">Domestic Violence Hotline</p>
            <p className="text-[11px] text-purple-300/80">24/7 Confidential Helpline</p>
          </div>
        </a>
      </div>

      <div className="rounded-xl bg-slate-900/60 p-3 border border-purple-900/40 text-xs text-purple-300/70">
        <span className="font-semibold text-purple-200">Note:</span> Phone dialing triggers native browser dialer. External SMS/Twilio broadcasts require active API key integration in settings.
      </div>
    </div>
  );
}

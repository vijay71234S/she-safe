"use client";

import { SOSButton } from "@/components/emergency/SOSButton";
import { EmergencyContacts } from "@/components/emergency/EmergencyContacts";
import { LiveLocation } from "@/components/emergency/LiveLocation";
import { EmergencyStatus } from "@/components/emergency/EmergencyStatus";
import { AlertTriangle, ShieldAlert, PhoneCall } from "lucide-react";

export default function EmergencyPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-red-500/40 bg-gradient-to-b from-red-950/40 via-slate-950 to-slate-950 p-6 shadow-2xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-600 text-white">
            <AlertTriangle className="h-6 w-6 animate-pulse" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">Emergency SOS & Assistance Hub</h1>
            <p className="text-xs text-red-200/80">
              Immediate distress trigger, location sharing, and emergency helpline dialer.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-panel rounded-3xl p-4 border border-red-500/30 flex items-center justify-center">
          <SOSButton />
        </div>

        <div className="lg:col-span-2 space-y-6">
          <LiveLocation />
          <EmergencyStatus />
        </div>
      </div>

      <EmergencyContacts />
    </div>
  );
}

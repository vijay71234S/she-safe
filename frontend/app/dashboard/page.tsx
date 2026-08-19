"use client";

import { useAuth } from "@/hooks/useAuth";
import { SOSButton } from "@/components/emergency/SOSButton";
import { LiveLocation } from "@/components/emergency/LiveLocation";
import { EmergencyContacts } from "@/components/emergency/EmergencyContacts";
import { SafetyOverview } from "@/components/dashboard/SafetyOverview";
import { RecentReports } from "@/components/dashboard/RecentReports";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { Shield, Sparkles } from "lucide-react";

export default function UserDashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="glass-panel rounded-3xl p-6 border border-purple-800/40 bg-gradient-to-r from-purple-950/60 via-slate-950 to-purple-950/40">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-fuchsia-400 bg-fuchsia-950/60 px-2.5 py-0.5 rounded-md border border-fuchsia-700/40 flex items-center gap-1">
                <Sparkles className="h-3 w-3 text-fuchsia-400" />
                Live Protection Active
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">
              Welcome back, {user?.full_name || "Elena"}!
            </h1>
            <p className="text-xs text-purple-300/80 mt-1">
              Here is your personal safety overview, active beacons, and quick empowerment links.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-slate-900/80 px-4 py-2 border border-purple-800/40">
            <Shield className="h-5 w-5 text-emerald-400" />
            <div className="text-left">
              <span className="text-[10px] text-purple-400 block font-bold uppercase">Status</span>
              <span className="text-xs font-extrabold text-emerald-300">Protected & Monitored</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions Bar */}
      <QuickActions />

      {/* Main Grid: SOS & Live Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-panel rounded-3xl p-4 border border-purple-800/30 flex items-center justify-center">
          <SOSButton />
        </div>

        <div className="lg:col-span-2 space-y-6">
          <SafetyOverview />
          <LiveLocation />
        </div>
      </div>

      {/* Lower Grid: Contacts & Recent Reports */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <EmergencyContacts />
        <RecentReports />
      </div>
    </div>
  );
}

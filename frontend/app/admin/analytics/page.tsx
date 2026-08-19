"use client";

import { BarChart3, TrendingUp, ShieldAlert, Users } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-amber-500/40">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <BarChart3 className="h-6 w-6 text-amber-400" />
          <span>Platform Safety & Usage Analytics</span>
        </h1>
        <p className="text-xs text-purple-300/80 mt-1">
          Regional incident trends, SOS activation velocity, and empowerment platform adoption.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Monthly Active Users" value="8,420" subtitle="+14% this month" icon={Users} colorClass="text-purple-400" />
        <StatCard title="SOS Resolution Rate" value="98.5%" subtitle="Avg response < 4 mins" icon={TrendingUp} colorClass="text-emerald-400" />
        <StatCard title="Incident Hotspot Flags" value="14" subtitle="Flagged for municipal lighting" icon={ShieldAlert} colorClass="text-rose-400" />
      </div>
    </div>
  );
}

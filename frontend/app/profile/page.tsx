"use client";

import { useAuth } from "@/hooks/useAuth";
import { User, Phone, Mail, Calendar, Shield, Award } from "lucide-react";

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-purple-800/40">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-purple-700 via-fuchsia-600 to-rose-500 text-white font-black text-2xl shadow-xl">
            {user?.full_name?.charAt(0) || "U"}
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">{user?.full_name || "Elena Rostova"}</h1>
            <p className="text-xs text-fuchsia-400 font-semibold uppercase tracking-wider">{user?.role || "user"} Account</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel rounded-2xl p-6 border border-purple-800/30 space-y-4 text-xs">
          <h3 className="text-sm font-bold text-white mb-2">Account Details</h3>

          <div className="flex items-center gap-3 rounded-xl bg-slate-900/60 p-3 border border-purple-900/40">
            <Mail className="h-4 w-4 text-purple-400" />
            <div>
              <span className="text-[10px] text-purple-400 block">Email Address</span>
              <span className="font-semibold text-white">{user?.email || "elena@shesafe.demo"}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-slate-900/60 p-3 border border-purple-900/40">
            <Phone className="h-4 w-4 text-purple-400" />
            <div>
              <span className="text-[10px] text-purple-400 block">Phone Number</span>
              <span className="font-semibold text-white">{user?.phone || "+1 (555) 019-2834"}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-slate-900/60 p-3 border border-purple-900/40">
            <Shield className="h-4 w-4 text-emerald-400" />
            <div>
              <span className="text-[10px] text-purple-400 block">Account Security Status</span>
              <span className="font-semibold text-emerald-300">Verified & Encrypted</span>
            </div>
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6 border border-purple-800/30 space-y-4 text-xs">
          <h3 className="text-sm font-bold text-white mb-2">Safety Badges & Certifications</h3>

          <div className="flex items-center gap-3 rounded-xl bg-purple-950/50 p-3 border border-purple-700/40">
            <Award className="h-5 w-5 text-fuchsia-400" />
            <div>
              <span className="font-bold text-white">Self-Defense Readiness Certified</span>
              <span className="text-[10px] text-purple-300/70 block">Completed Situational Awareness Assessment</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

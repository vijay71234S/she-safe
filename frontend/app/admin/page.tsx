"use client";

import Link from "next/link";
import { StatCard } from "@/components/dashboard/StatCard";
import {
  ShieldCheck,
  Users,
  AlertTriangle,
  ShieldAlert,
  Building2,
  Briefcase,
  GraduationCap,
  BookOpen,
  BarChart3,
  CheckCircle2,
} from "lucide-react";

export default function AdminDashboardPage() {
  const adminLinks = [
    { label: "Users Management", href: "/admin/users", icon: Users },
    { label: "Incident Verification Queue", href: "/admin/incidents", icon: ShieldAlert },
    { label: "Active Emergency Events", href: "/admin/emergency", icon: AlertTriangle },
    { label: "NGO Verification", href: "/admin/organizations", icon: Building2 },
    { label: "Jobs Directory Admin", href: "/admin/jobs", icon: Briefcase },
    { label: "Courses Admin", href: "/admin/courses", icon: GraduationCap },
    { label: "Legal Resources Admin", href: "/admin/legal", icon: BookOpen },
    { label: "Platform Analytics", href: "/admin/analytics", icon: BarChart3 },
  ];

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-amber-500/40 bg-gradient-to-r from-amber-950/40 via-slate-950 to-slate-950">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-lg">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">Platform Administrator Portal</h1>
            <p className="text-xs text-amber-200/80 mt-0.5">
              Comprehensive platform moderation, user role oversight, incident verification, and NGO verification workflows.
            </p>
          </div>
        </div>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Registered Users" value="1,248" subtitle="Users across 12 cities" icon={Users} colorClass="text-purple-400" />
        <StatCard title="Active Emergency Events" value="1" subtitle="Requires immediate response" icon={AlertTriangle} colorClass="text-red-400" />
        <StatCard title="Pending Incident Reports" value="3" subtitle="Awaiting admin verification" icon={ShieldAlert} colorClass="text-rose-400" />
        <StatCard title="Verified NGO Partners" value="18" subtitle="Active shelter networks" icon={Building2} colorClass="text-emerald-400" />
      </div>

      {/* Admin Modules Grid */}
      <div>
        <h2 className="text-base font-bold text-white mb-3">Admin Command Modules</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {adminLinks.map((mod, i) => {
            const Icon = mod.icon;
            return (
              <Link
                key={i}
                href={mod.href}
                className="glass-panel glass-panel-hover rounded-2xl p-5 border border-purple-800/30 flex flex-col justify-between space-y-3 group"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                    {mod.label}
                  </h3>
                </div>
                <span className="text-[11px] font-bold text-amber-400">Manage Section →</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

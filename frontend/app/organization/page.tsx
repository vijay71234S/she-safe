"use client";

import Link from "next/link";
import { Building2, ShieldCheck, HeartHandshake, Calendar, BookOpen, AlertCircle } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";

export default function OrganizationDashboardPage() {
  const orgLinks = [
    { label: "Assigned Incident Requests", href: "/organization/incidents", icon: ShieldCheck },
    { label: "Community Events & Workshops", href: "/organization/events", icon: Calendar },
    { label: "Published NGO Resources", href: "/organization/resources", icon: BookOpen },
  ];

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-emerald-500/40 bg-gradient-to-r from-emerald-950/40 via-slate-950 to-slate-950">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-lg">
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">NGO Partner Management Portal</h1>
            <p className="text-xs text-emerald-200/80 mt-0.5">
              Grace Hope Foundation • Verified Shelter & Legal Aid Partner
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Assigned Support Requests" value="4" subtitle="Pending case review" icon={HeartHandshake} colorClass="text-emerald-400" />
        <StatCard title="Upcoming Community Events" value="2" subtitle="Self-defense & legal aid" icon={Calendar} colorClass="text-purple-400" />
        <StatCard title="Published Resources" value="6" subtitle="Downloaded 420 times" icon={BookOpen} colorClass="text-indigo-400" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {orgLinks.map((link, i) => {
          const Icon = link.icon;
          return (
            <Link
              key={i}
              href={link.href}
              className="glass-panel glass-panel-hover rounded-2xl p-5 border border-purple-800/30 flex flex-col justify-between space-y-3 group"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                {link.label}
              </h3>
              <span className="text-[11px] font-bold text-emerald-400">Open Module →</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

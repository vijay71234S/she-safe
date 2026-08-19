"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  AlertTriangle,
  MapPin,
  ShieldAlert,
  Award,
  Briefcase,
  GraduationCap,
  HeartHandshake,
  Users,
  Swords,
  BookOpen,
  Building2,
  Settings,
  User,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export function Sidebar() {
  const pathname = usePathname();
  const { role } = useAuth();

  const mainLinks = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "SOS Emergency", href: "/emergency", icon: AlertTriangle, highlight: true },
    { label: "Safety Map", href: "/safety-map", icon: MapPin },
    { label: "Report Incident", href: "/report", icon: ShieldAlert },
    { label: "Empowerment Hub", href: "/empowerment", icon: Award },
    { label: "Self-Defense", href: "/self-defense", icon: Swords },
    { label: "Legal Awareness", href: "/legal", icon: BookOpen },
    { label: "Support & NGOs", href: "/support", icon: HeartHandshake },
    { label: "Community Forum", href: "/community", icon: Users },
  ];

  const empowermentSubLinks = [
    { label: "Jobs", href: "/empowerment/jobs", icon: Briefcase },
    { label: "Courses", href: "/empowerment/courses", icon: GraduationCap },
    { label: "Scholarships", href: "/empowerment/scholarships", icon: Award },
    { label: "Mentorship", href: "/empowerment/mentorship", icon: Users },
  ];

  return (
    <aside className="w-64 flex-shrink-0 hidden lg:block border-r border-purple-900/30 bg-slate-950/60 p-4 min-h-[calc(100vh-4rem)]">
      <div className="space-y-6">
        
        {/* Quick Navigation Section */}
        <div>
          <h3 className="px-3 text-[11px] font-bold uppercase tracking-wider text-purple-400/70 mb-2">
            Main Platform
          </h3>
          <nav className="space-y-1">
            {mainLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                    link.highlight
                      ? "bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20"
                      : isActive
                      ? "bg-gradient-to-r from-purple-800/60 to-fuchsia-900/40 text-fuchsia-200 border border-purple-600/30 shadow-md"
                      : "text-purple-300 hover:bg-purple-900/30 hover:text-white"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${link.highlight ? "text-red-400" : "text-fuchsia-400"}`} />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Empowerment Sub Menu */}
        <div>
          <h3 className="px-3 text-[11px] font-bold uppercase tracking-wider text-purple-400/70 mb-2">
            Empowerment Direct
          </h3>
          <nav className="space-y-1">
            {empowermentSubLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                    isActive ? "bg-purple-900/50 text-fuchsia-300" : "text-purple-300/80 hover:bg-purple-900/20 hover:text-purple-200"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 text-purple-400" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Portals & Settings */}
        <div className="pt-4 border-t border-purple-900/30">
          <h3 className="px-3 text-[11px] font-bold uppercase tracking-wider text-purple-400/70 mb-2">
            Portals & Profile
          </h3>
          <nav className="space-y-1">
            {role === "admin" && (
              <Link
                href="/admin"
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold text-amber-300 bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20 transition-colors"
              >
                <ShieldCheck className="h-4 w-4 text-amber-400" />
                <span>Admin Command</span>
              </Link>
            )}

            {role === "organization" && (
              <Link
                href="/organization"
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors"
              >
                <Building2 className="h-4 w-4 text-emerald-400" />
                <span>NGO Partner Hub</span>
              </Link>
            )}

            <Link
              href="/profile"
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                pathname === "/profile" ? "bg-purple-800/40 text-purple-200" : "text-purple-300 hover:bg-purple-900/30"
              }`}
            >
              <User className="h-4 w-4 text-purple-400" />
              <span>My Profile</span>
            </Link>

            <Link
              href="/settings"
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                pathname === "/settings" ? "bg-purple-800/40 text-purple-200" : "text-purple-300 hover:bg-purple-900/30"
              }`}
            >
              <Settings className="h-4 w-4 text-purple-400" />
              <span>Settings</span>
            </Link>
          </nav>
        </div>

      </div>
    </aside>
  );
}

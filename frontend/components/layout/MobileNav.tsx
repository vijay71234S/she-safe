"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, Shield, AlertTriangle, MapPin, ShieldAlert, Award, Swords, BookOpen, HeartHandshake, Users, User, Settings } from "lucide-react";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname();

  if (!isOpen) return null;

  const links = [
    { label: "Dashboard", href: "/dashboard", icon: Shield },
    { label: "SOS Emergency", href: "/emergency", icon: AlertTriangle, highlight: true },
    { label: "Safety Map", href: "/safety-map", icon: MapPin },
    { label: "Report Incident", href: "/report", icon: ShieldAlert },
    { label: "Empowerment Hub", href: "/empowerment", icon: Award },
    { label: "Self-Defense", href: "/self-defense", icon: Swords },
    { label: "Legal Awareness", href: "/legal", icon: BookOpen },
    { label: "Support & NGOs", href: "/support", icon: HeartHandshake },
    { label: "Community Forum", href: "/community", icon: Users },
    { label: "My Profile", href: "/profile", icon: User },
    { label: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <div className="fixed inset-0 z-50 flex lg:hidden">
      {/* Overlay Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Content */}
      <div className="relative flex w-4/5 max-w-xs flex-1 flex-col bg-slate-950 border-r border-purple-900/40 p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-purple-600 to-rose-500 text-white">
              <Shield className="h-4 w-4" />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">SHE-SAFE</span>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-purple-400 hover:bg-purple-900/40"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="space-y-1.5 overflow-y-auto max-h-[calc(100vh-8rem)]">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  link.highlight
                    ? "bg-red-500/20 text-red-300 border border-red-500/40"
                    : isActive
                    ? "bg-purple-800/40 text-fuchsia-200 border border-purple-600/30"
                    : "text-purple-300 hover:bg-purple-900/30"
                }`}
              >
                <Icon className={`h-4 w-4 ${link.highlight ? "text-red-400" : "text-fuchsia-400"}`} />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

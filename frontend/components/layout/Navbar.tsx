"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield, AlertTriangle, MapPin, BookOpen, Users, Award, ShieldAlert, User, LogOut, Menu } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

interface NavbarProps {
  onOpenMobileNav?: () => void;
}

export function Navbar({ onOpenMobileNav }: NavbarProps) {
  const pathname = usePathname();
  const { user, isAuthenticated, role, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-purple-900/40 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileNav}
            className="rounded-lg p-2 text-purple-300 hover:bg-purple-900/30 lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-6 w-6" />
          </button>
          
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-purple-700 via-fuchsia-600 to-rose-500 shadow-lg shadow-purple-900/40 group-hover:scale-105 transition-transform">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-purple-200 via-fuchsia-300 to-rose-300 bg-clip-text text-transparent">
                SHE-SAFE
              </span>
              <span className="hidden text-[10px] uppercase font-bold tracking-widest text-fuchsia-400/80 sm:block">
                Safety & Empowerment
              </span>
            </div>
          </Link>
        </div>

        {/* Main Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          <Link
            href="/emergency"
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
              pathname === "/emergency"
                ? "bg-red-500/20 text-red-300 border border-red-500/40 shadow-[0_0_15px_rgba(239,68,68,0.2)]"
                : "text-red-400 hover:bg-red-950/30 hover:text-red-300"
            }`}
          >
            <AlertTriangle className="h-4 w-4 animate-pulse" />
            <span>SOS Emergency</span>
          </Link>

          <Link
            href="/safety-map"
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              pathname === "/safety-map" ? "bg-purple-800/40 text-purple-200" : "text-purple-300 hover:bg-purple-900/30"
            }`}
          >
            <MapPin className="h-4 w-4 text-fuchsia-400" />
            <span>Safety Map</span>
          </Link>

          <Link
            href="/report"
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              pathname === "/report" ? "bg-purple-800/40 text-purple-200" : "text-purple-300 hover:bg-purple-900/30"
            }`}
          >
            <ShieldAlert className="h-4 w-4 text-rose-400" />
            <span>Report</span>
          </Link>

          <Link
            href="/empowerment"
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              pathname.startsWith("/empowerment") ? "bg-purple-800/40 text-purple-200" : "text-purple-300 hover:bg-purple-900/30"
            }`}
          >
            <Award className="h-4 w-4 text-purple-400" />
            <span>Empowerment</span>
          </Link>

          <Link
            href="/community"
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              pathname === "/community" ? "bg-purple-800/40 text-purple-200" : "text-purple-300 hover:bg-purple-900/30"
            }`}
          >
            <Users className="h-4 w-4 text-indigo-400" />
            <span>Community</span>
          </Link>

          <Link
            href="/legal"
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              pathname === "/legal" ? "bg-purple-800/40 text-purple-200" : "text-purple-300 hover:bg-purple-900/30"
            }`}
          >
            <BookOpen className="h-4 w-4 text-blue-400" />
            <span>Legal Aid</span>
          </Link>
        </nav>

        {/* User Account / Portal Links */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <Link
                href="/dashboard"
                className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-purple-500/30 bg-purple-950/50 text-sm font-semibold text-purple-200 hover:bg-purple-900/50 transition-colors"
              >
                <User className="h-4 w-4 text-fuchsia-400" />
                <span>Dashboard</span>
              </Link>

              {role === "admin" && (
                <Link
                  href="/admin"
                  className="px-2.5 py-1 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-wider"
                >
                  Admin
                </Link>
              )}

              {role === "organization" && (
                <Link
                  href="/organization"
                  className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider"
                >
                  NGO Portal
                </Link>
              )}

              <button
                onClick={logout}
                title="Log Out"
                className="rounded-lg p-2 text-purple-400 hover:bg-purple-900/40 hover:text-rose-400 transition-colors"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="px-3.5 py-1.5 rounded-lg text-sm font-semibold text-purple-200 hover:text-white transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-sm font-semibold text-white shadow-md shadow-purple-900/30 transition-all"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

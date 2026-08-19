"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Shield, Lock, Mail, ArrowRight } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"user" | "admin" | "organization">("user");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login({
      id: `user-${Date.now()}`,
      full_name: email.split("@")[0] || "SHE-SAFE User",
      email,
      role,
      created_at: new Date().toISOString(),
    });
    
    if (role === "admin") router.push("/admin");
    else if (role === "organization") router.push("/organization");
    else router.push("/dashboard");
  };

  return (
    <div className="flex min-h-[75vh] items-center justify-center py-8">
      <div className="w-full max-w-md space-y-6 glass-panel rounded-3xl p-8 border border-purple-800/40 shadow-2xl">
        <div className="text-center space-y-2">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-purple-700 to-rose-500 text-white shadow-lg">
            <Shield className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-black text-white">Sign In to SHE-SAFE</h2>
          <p className="text-xs text-purple-300/70">
            Access emergency response tools, risk maps & empowerment portals
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-purple-300 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-purple-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="user@shesafe.demo"
                className="w-full rounded-xl bg-slate-900 border border-purple-800/50 pl-9 pr-3 py-2.5 text-xs text-white placeholder-purple-400/50 focus:outline-none focus:border-fuchsia-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-purple-300 mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 h-4 w-4 text-purple-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl bg-slate-900 border border-purple-800/50 pl-9 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-fuchsia-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-purple-300 mb-1">Select Role Portal</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as any)}
              className="w-full rounded-xl bg-slate-900 border border-purple-800/50 px-3 py-2.5 text-xs text-white focus:outline-none focus:border-fuchsia-500"
            >
              <option value="user">Standard User Portal</option>
              <option value="organization">NGO Partner Portal</option>
              <option value="admin">Platform Admin Portal</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-rose-500 py-3 text-sm font-bold text-white shadow-lg hover:opacity-95 transition-opacity"
          >
            <span>Sign In</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="text-center text-xs text-purple-300/70 border-t border-purple-900/40 pt-4">
          Don't have an account?{" "}
          <Link href="/register" className="font-bold text-fuchsia-400 hover:underline">
            Register Here
          </Link>
        </div>
      </div>
    </div>
  );
}

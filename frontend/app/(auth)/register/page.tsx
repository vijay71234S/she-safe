"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Shield, User, Mail, Phone, Lock, HeartHandshake, ArrowRight } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login({
      id: `user-${Date.now()}`,
      full_name: fullName || "Registered User",
      email,
      phone,
      role: "user",
      created_at: new Date().toISOString(),
    });
    router.push("/dashboard");
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center py-8">
      <div className="w-full max-w-lg space-y-6 glass-panel rounded-3xl p-8 border border-purple-800/40 shadow-2xl">
        <div className="text-center space-y-2">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-purple-700 to-rose-500 text-white shadow-lg">
            <Shield className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-black text-white">Create SHE-SAFE Account</h2>
          <p className="text-xs text-purple-300/70">
            Join the integrated safety & empowerment platform for women
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-purple-300 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Elena Rostova"
                className="w-full rounded-xl bg-slate-900 border border-purple-800/50 px-3 py-2.5 text-xs text-white placeholder-purple-400/50 focus:outline-none focus:border-fuchsia-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-purple-300 mb-1">Phone Number</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 019-2834"
                className="w-full rounded-xl bg-slate-900 border border-purple-800/50 px-3 py-2.5 text-xs text-white focus:outline-none focus:border-fuchsia-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-purple-300 mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="elena@shesafe.demo"
              className="w-full rounded-xl bg-slate-900 border border-purple-800/50 px-3 py-2.5 text-xs text-white placeholder-purple-400/50 focus:outline-none focus:border-fuchsia-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-purple-300 mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl bg-slate-900 border border-purple-800/50 px-3 py-2.5 text-xs text-white focus:outline-none focus:border-fuchsia-500"
            />
          </div>

          <div className="rounded-xl bg-red-950/30 p-4 border border-red-500/30 space-y-3">
            <h4 className="text-xs font-bold text-red-300 flex items-center gap-1.5">
              <HeartHandshake className="h-4 w-4 text-red-400" />
              <span>Primary Emergency Contact (Required)</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Contact Name (e.g. Mother)"
                className="w-full rounded-lg bg-slate-900 border border-purple-800/50 px-3 py-2 text-xs text-white focus:outline-none"
              />
              <input
                type="tel"
                required
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                placeholder="Contact Phone"
                className="w-full rounded-lg bg-slate-900 border border-purple-800/50 px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-rose-500 py-3 text-sm font-bold text-white shadow-lg hover:opacity-95 transition-opacity"
          >
            <span>Complete Registration</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="text-center text-xs text-purple-300/70 border-t border-purple-900/40 pt-4">
          Already registered?{" "}
          <Link href="/login" className="font-bold text-fuchsia-400 hover:underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}

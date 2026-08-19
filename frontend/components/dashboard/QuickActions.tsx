import Link from "next/link";
import { AlertTriangle, MapPin, ShieldAlert, Swords, BookOpen, Award, Users } from "lucide-react";

export function QuickActions() {
  const actions = [
    { label: "🚨 SOS", href: "/emergency", color: "bg-red-600/20 text-red-300 border-red-500/40 hover:bg-red-600/30" },
    { label: "🗺️ Safe Map", href: "/safety-map", color: "bg-purple-900/40 text-fuchsia-300 border-purple-600/40 hover:bg-purple-800/40" },
    { label: "📝 Report Incident", href: "/report", color: "bg-rose-950/40 text-rose-300 border-rose-600/40 hover:bg-rose-900/40" },
    { label: "🥋 Self Defense", href: "/self-defense", color: "bg-indigo-950/40 text-indigo-300 border-indigo-600/40 hover:bg-indigo-900/40" },
    { label: "⚖️ Legal Help", href: "/legal", color: "bg-blue-950/40 text-blue-300 border-blue-600/40 hover:bg-blue-900/40" },
    { label: "💼 Empowerment", href: "/empowerment", color: "bg-fuchsia-950/40 text-fuchsia-300 border-fuchsia-600/40 hover:bg-fuchsia-900/40" },
    { label: "👥 Community", href: "/community", color: "bg-slate-900/60 text-purple-200 border-purple-700/40 hover:bg-purple-900/40" },
  ];

  return (
    <div className="glass-panel rounded-2xl p-5 border border-purple-800/30">
      <h3 className="text-base font-bold text-white mb-3">Quick Actions</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
        {actions.map((act) => (
          <Link
            key={act.href}
            href={act.href}
            className={`flex items-center justify-center p-3 rounded-xl border text-xs font-bold transition-all text-center ${act.color}`}
          >
            {act.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

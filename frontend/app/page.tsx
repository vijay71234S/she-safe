import Link from "next/link";
import {
  Shield,
  AlertTriangle,
  MapPin,
  ShieldAlert,
  Award,
  Swords,
  BookOpen,
  Users,
  Building2,
  ArrowRight,
  HeartHandshake,
  CheckCircle2,
} from "lucide-react";

export default function LandingPage() {
  const stats = [
    { label: "Safety Resources", value: "2,500+", note: "Demo metrics" },
    { label: "Verified Organizations", value: "180+", note: "Demo metrics" },
    { label: "Educational Courses", value: "350+", note: "Demo metrics" },
    { label: "Community Reports", value: "1,200+", note: "Demo metrics" },
  ];

  const features = [
    {
      title: "1. Real-Time Emergency SOS",
      desc: "One-tap panic trigger broadcasting live browser coordinates to trusted contacts and local dispatchers.",
      icon: AlertTriangle,
      color: "text-red-400 bg-red-950/40 border-red-500/30",
      href: "/emergency",
    },
    {
      title: "2. Smart Safety Heatmap",
      desc: "Community crowd-sourced safety scoring, street lighting metrics, and AI safer route navigation.",
      icon: MapPin,
      color: "text-fuchsia-400 bg-purple-950/40 border-purple-500/30",
      href: "/safety-map",
    },
    {
      title: "3. Incident Reporting",
      desc: "Submit verified or anonymous safety reports with media evidence upload to alert nearby users.",
      icon: ShieldAlert,
      color: "text-rose-400 bg-rose-950/40 border-rose-500/30",
      href: "/report",
    },
    {
      title: "4. Women Empowerment Hub",
      desc: "Access women-tailored tech jobs, skill build courses, higher education grants, and verified mentors.",
      icon: Award,
      color: "text-purple-400 bg-purple-950/40 border-purple-500/30",
      href: "/empowerment",
    },
    {
      title: "5. Self-Defense Academy",
      desc: "Step-by-step video courses, situational awareness guides, and interactive self-defense quizzes.",
      icon: Swords,
      color: "text-indigo-400 bg-indigo-950/40 border-indigo-500/30",
      href: "/self-defense",
    },
    {
      title: "6. Legal Rights & Awareness",
      desc: "Understand statutory rights regarding workplace harassment, cyber stalking, and protective injunctions.",
      icon: BookOpen,
      color: "text-blue-400 bg-blue-950/40 border-blue-500/30",
      href: "/legal",
    },
    {
      title: "7. Moderated Community",
      desc: "Safe peer space to share advice, safety alerts, event notices, and supportive discussions.",
      icon: Users,
      color: "text-emerald-400 bg-emerald-950/40 border-emerald-500/30",
      href: "/community",
    },
    {
      title: "8. NGO Partner Portal",
      desc: "Connect directly with verified domestic violence shelters, legal counsel, and psychological support.",
      icon: Building2,
      color: "text-amber-400 bg-amber-950/40 border-amber-500/30",
      href: "/support",
    },
  ];

  return (
    <div className="space-y-16 py-6">
      
      {/* HERO SECTION */}
      <section className="relative rounded-3xl border border-purple-800/40 bg-gradient-to-b from-purple-950/60 via-slate-950 to-slate-950 p-8 sm:p-12 text-center overflow-hidden glass-panel">
        <div className="mx-auto max-w-3xl space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-950/40 px-4 py-1.5 text-xs font-bold text-fuchsia-300">
            <Shield className="h-4 w-4 text-fuchsia-400" />
            <span>SHE-SAFE • Integrated Women Safety & Empowerment Platform</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
            SHE-SAFE
          </h1>

          <p className="text-xl sm:text-2xl font-extrabold bg-gradient-to-r from-fuchsia-300 via-purple-200 to-rose-300 bg-clip-text text-transparent">
            "Your Safety. Your Freedom. Your Future."
          </p>

          <p className="text-sm sm:text-base text-purple-200/80 leading-relaxed max-w-xl mx-auto">
            An intelligent platform designed to help women stay safe, informed, connected and empowered with real-time emergency SOS, AI risk heatmaps, legal aid, and career growth resources.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/register"
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-rose-500 px-8 py-3.5 text-sm font-extrabold text-white shadow-xl shadow-purple-900/50 hover:scale-105 transition-transform"
            >
              <span>Get Started Free</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/emergency"
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-red-600/20 border border-red-500/50 px-8 py-3.5 text-sm font-extrabold text-red-300 shadow-[0_0_20px_rgba(239,68,68,0.3)] hover:bg-red-600/30 transition-colors"
            >
              <AlertTriangle className="h-4 w-4 text-red-400 animate-pulse" />
              <span>Emergency Help (SOS)</span>
            </Link>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div key={i} className="glass-panel rounded-2xl p-5 text-center border border-purple-800/30">
            <div className="text-3xl font-black text-white mb-1">{s.value}</div>
            <div className="text-xs font-semibold text-purple-300/80">{s.label}</div>
            <div className="text-[10px] text-purple-400/50 mt-1 uppercase font-mono">{s.note}</div>
          </div>
        ))}
      </section>

      {/* MODULE FEATURES GRID */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Integrated Safety & Empowerment Modules
          </h2>
          <p className="text-xs sm:text-sm text-purple-300/70 max-w-lg mx-auto">
            Everything you need in one responsive, role-based platform designed with privacy and security at its core.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <Link
                key={i}
                href={feat.href}
                className="glass-panel glass-panel-hover rounded-2xl p-5 border flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${feat.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-fuchsia-300 transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-purple-200/70 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
                <span className="text-xs font-bold text-fuchsia-400 flex items-center gap-1">
                  <span>Explore Module</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

    </div>
  );
}

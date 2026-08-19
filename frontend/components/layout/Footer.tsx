import Link from "next/link";
import { Shield, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-purple-900/40 bg-slate-950/90 py-12 text-purple-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Col */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-purple-700 to-rose-500 text-white">
                <Shield className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">SHE-SAFE</span>
            </div>
            <p className="text-xs text-purple-300/70 leading-relaxed">
              "Your Safety. Your Freedom. Your Future." An integrated platform designed to empower women with real-time safety response, legal aid, educational resources, and career growth.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-purple-200 mb-3">Safety Features</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/emergency" className="hover:text-fuchsia-300 transition-colors">SOS Emergency Broadcast</Link></li>
              <li><Link href="/safety-map" className="hover:text-fuchsia-300 transition-colors">Interactive Safety Heatmap</Link></li>
              <li><Link href="/report" className="hover:text-fuchsia-300 transition-colors">Anonymous Incident Reporting</Link></li>
              <li><Link href="/self-defense" className="hover:text-fuchsia-300 transition-colors">Self-Defense Academy</Link></li>
            </ul>
          </div>

          {/* Empowerment Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-purple-200 mb-3">Empowerment</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/empowerment/jobs" className="hover:text-fuchsia-300 transition-colors">Women Career Opportunities</Link></li>
              <li><Link href="/empowerment/courses" className="hover:text-fuchsia-300 transition-colors">Skill Training Courses</Link></li>
              <li><Link href="/empowerment/scholarships" className="hover:text-fuchsia-300 transition-colors">Higher Education Grants</Link></li>
              <li><Link href="/legal" className="hover:text-fuchsia-300 transition-colors">Legal Rights & Awareness</Link></li>
            </ul>
          </div>

          {/* Emergency Helplines */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-rose-300 mb-3">Emergency Helplines</h4>
            <div className="space-y-2 text-xs bg-red-950/30 p-3 rounded-lg border border-red-500/20">
              <p className="font-semibold text-rose-300">National Emergency: 911 / 112</p>
              <p className="text-purple-300/80">Domestic Violence Line: 1-800-799-SAFE</p>
              <p className="text-purple-300/80">Cyber Crime Helpline: 1-888-373-7888</p>
            </div>
          </div>

        </div>

        <div className="border-t border-purple-900/30 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-purple-400/60 gap-4">
          <p>© {new Date().getFullYear()} SHE-SAFE Platform. All rights reserved. Platform risk calculations are guidance estimates.</p>
          <div className="flex items-center gap-1">
            <span>Built with</span>
            <Heart className="h-3 w-3 text-rose-500 fill-rose-500" />
            <span>for Women Safety & Freedom Worldwide</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

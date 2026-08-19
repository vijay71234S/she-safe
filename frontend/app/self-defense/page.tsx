"use client";

import Link from "next/link";
import { Swords, Play, HelpCircle, Award, CheckCircle } from "lucide-react";

export default function SelfDefenseOverviewPage() {
  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-purple-800/40">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <Swords className="h-6 w-6 text-fuchsia-400" />
          <span>Self-Defense Academy</span>
        </h1>
        <p className="text-xs text-purple-300/80 mt-1">
          Interactive situational awareness training, wrist-release leverage techniques, and knowledge quizzes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Video Lessons Link */}
        <Link
          href="/self-defense/lessons"
          className="glass-panel glass-panel-hover rounded-2xl p-6 border border-purple-800/30 space-y-4 group"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-fuchsia-950/60 border border-fuchsia-700/40 text-fuchsia-400">
            <Play className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white group-hover:text-fuchsia-300 transition-colors">
              Video Lesson Library
            </h3>
            <p className="text-xs text-purple-200/80 mt-1 leading-relaxed">
              Step-by-step physical defense techniques categorized into Beginner, Intermediate, and Advanced modules.
            </p>
          </div>
          <span className="text-xs font-bold text-fuchsia-400">Browse 4 Video Modules →</span>
        </Link>

        {/* Quiz Link */}
        <Link
          href="/self-defense/quiz"
          className="glass-panel glass-panel-hover rounded-2xl p-6 border border-purple-800/30 space-y-4 group"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-950/60 border border-purple-700/40 text-indigo-400">
            <HelpCircle className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white group-hover:text-fuchsia-300 transition-colors">
              Interactive Safety Readiness Quiz
            </h3>
            <p className="text-xs text-purple-200/80 mt-1 leading-relaxed">
              Test your situational awareness response, legal boundary knowledge, and earn a digital safety certificate.
            </p>
          </div>
          <span className="text-xs font-bold text-fuchsia-400">Start Knowledge Test →</span>
        </Link>

      </div>
    </div>
  );
}

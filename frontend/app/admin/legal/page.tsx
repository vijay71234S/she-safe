"use client";

import { BookOpen, Plus } from "lucide-react";

export default function AdminLegalPage() {
  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-amber-500/40 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-amber-400" />
            <span>Legal Resource Management</span>
          </h1>
          <p className="text-xs text-purple-300/80 mt-1">Publish verified statutory rights and reporting guidelines.</p>
        </div>
        <button className="flex items-center gap-1 rounded-xl bg-amber-500/20 px-3 py-2 text-xs font-bold text-amber-300 border border-amber-500/30">
          <Plus className="h-4 w-4" />
          <span>Add Legal Article</span>
        </button>
      </div>

      <div className="glass-panel rounded-xl p-4 border border-purple-800/30 text-xs text-purple-300">
        Title VII Workplace Protections & Injunction Procedures • 3 Active Articles
      </div>
    </div>
  );
}

"use client";

import { GraduationCap, Plus } from "lucide-react";

export default function AdminCoursesPage() {
  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-amber-500/40 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-amber-400" />
            <span>Courses Directory Administration</span>
          </h1>
          <p className="text-xs text-purple-300/80 mt-1">Manage digital safety and skill courses.</p>
        </div>
        <button className="flex items-center gap-1 rounded-xl bg-amber-500/20 px-3 py-2 text-xs font-bold text-amber-300 border border-amber-500/30">
          <Plus className="h-4 w-4" />
          <span>Add Course</span>
        </button>
      </div>

      <div className="glass-panel rounded-xl p-4 border border-purple-800/30 text-xs text-purple-300">
        Digital Safety & Privacy Mastery • 4 Modules Loaded
      </div>
    </div>
  );
}

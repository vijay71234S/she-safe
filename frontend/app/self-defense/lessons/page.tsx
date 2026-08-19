"use client";

import { useState, useEffect } from "react";
import { SelfDefenseLesson } from "@/types/empowerment";
import { getSelfDefenseLessons } from "@/services/empowermentService";
import { Play, Clock, CheckCircle2 } from "lucide-react";

export default function LessonsPage() {
  const [lessons, setLessons] = useState<SelfDefenseLesson[]>([]);
  const [activeVideo, setActiveVideo] = useState<SelfDefenseLesson | null>(null);

  useEffect(() => {
    getSelfDefenseLessons().then((data) => {
      setLessons(data);
      if (data.length > 0) setActiveVideo(data[0]);
    });
  }, []);

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-purple-800/40">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <Play className="h-6 w-6 text-fuchsia-400" />
          <span>Self-Defense Video Training Modules</span>
        </h1>
        <p className="text-xs text-purple-300/80 mt-1">
          Beginner, Intermediate, and Advanced physical escape & de-escalation tutorials.
        </p>
      </div>

      {activeVideo && (
        <div className="glass-panel rounded-3xl p-6 border border-purple-800/30 space-y-4">
          <div className="aspect-video w-full overflow-hidden rounded-2xl border border-purple-800/40 bg-black">
            <iframe
              src={activeVideo.video_url}
              title={activeVideo.title}
              className="h-full w-full"
              allowFullScreen
            />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase bg-fuchsia-950/60 text-fuchsia-300 border border-fuchsia-700/40">
                {activeVideo.difficulty}
              </span>
              <span className="text-xs text-purple-300/70">{activeVideo.duration}</span>
            </div>
            <h2 className="text-xl font-bold text-white">{activeVideo.title}</h2>
            <p className="text-xs text-purple-200/80 mt-1">{activeVideo.description}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {lessons.map((les) => (
          <button
            key={les.id}
            onClick={() => setActiveVideo(les)}
            className={`glass-panel glass-panel-hover rounded-2xl p-4 text-left border transition-all ${
              activeVideo?.id === les.id
                ? "border-fuchsia-500 bg-purple-900/50 shadow-lg"
                : "border-purple-800/30"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-fuchsia-400">
                {les.difficulty}
              </span>
              <span className="text-[11px] text-purple-300/70">{les.duration}</span>
            </div>
            <h3 className="text-sm font-bold text-white mb-1">{les.title}</h3>
            <p className="text-xs text-purple-200/70 line-clamp-2">{les.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

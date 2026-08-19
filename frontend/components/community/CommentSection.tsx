"use client";

import { useState } from "react";
import { Send } from "lucide-react";

interface CommentSectionProps {
  postId: string;
}

export function CommentSection({ postId }: CommentSectionProps) {
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState([
    { id: "c1", author: "Maria R.", text: "Stay safe everyone!", time: "1 hour ago" },
  ]);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText) return;
    setComments([
      ...comments,
      { id: `c-${Date.now()}`, author: "Elena R. (You)", text: commentText, time: "Just now" },
    ]);
    setCommentText("");
  };

  return (
    <div className="space-y-3 pt-2">
      <form onSubmit={handleAddComment} className="flex gap-2">
        <input
          type="text"
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder="Write a supportive comment..."
          className="flex-1 rounded-lg bg-slate-900 border border-purple-800/50 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-fuchsia-500"
        />
        <button
          type="submit"
          className="rounded-lg bg-fuchsia-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-fuchsia-500"
        >
          Comment
        </button>
      </form>

      <div className="space-y-1.5">
        {comments.map((c) => (
          <div key={c.id} className="rounded-lg bg-slate-900/60 p-2 text-xs border border-purple-900/30">
            <div className="flex items-center justify-between font-semibold text-purple-300 text-[11px] mb-0.5">
              <span>{c.author}</span>
              <span className="text-[10px] text-purple-400/60">{c.time}</span>
            </div>
            <p className="text-purple-200/90">{c.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

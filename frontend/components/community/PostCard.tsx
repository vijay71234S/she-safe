"use client";

import { useState } from "react";
import { CommunityPost } from "@/types/organization";
import { MessageSquare, ThumbsUp, ShieldAlert, Flag, User } from "lucide-react";
import { formatDate } from "@/lib/utils";

interface PostCardProps {
  post: CommunityPost;
}

export function PostCard({ post }: PostCardProps) {
  const [likes, setLikes] = useState(12);
  const [hasLiked, setHasLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);

  const toggleLike = () => {
    if (hasLiked) {
      setLikes(likes - 1);
      setHasLiked(false);
    } else {
      setLikes(likes + 1);
      setHasLiked(true);
    }
  };

  const categoryColor =
    post.category === "Safety Alert"
      ? "bg-rose-950/60 text-rose-300 border-rose-500/40"
      : post.category === "Advice"
      ? "bg-indigo-950/60 text-indigo-300 border-indigo-500/40"
      : "bg-purple-950/60 text-fuchsia-300 border-purple-500/40";

  return (
    <div className="glass-panel rounded-2xl p-5 border border-purple-800/30 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-900/40 text-fuchsia-400 font-bold">
            <User className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white">Community Member</p>
            <p className="text-[10px] text-purple-300/60">{formatDate(post.created_at)}</p>
          </div>
        </div>

        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${categoryColor}`}>
          {post.category}
        </span>
      </div>

      <h3 className="text-sm font-bold text-white">{post.title}</h3>
      <p className="text-xs text-purple-200/90 leading-relaxed">{post.content}</p>

      <div className="flex items-center justify-between border-t border-purple-900/30 pt-3 text-xs text-purple-300">
        <div className="flex items-center gap-4">
          <button
            onClick={toggleLike}
            className={`flex items-center gap-1.5 transition-colors ${
              hasLiked ? "text-fuchsia-400 font-bold" : "hover:text-white"
            }`}
          >
            <ThumbsUp className="h-3.5 w-3.5" />
            <span>{likes} Helpful</span>
          </button>

          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <MessageSquare className="h-3.5 w-3.5 text-fuchsia-400" />
            <span>{post.comments_count || 2} Comments</span>
          </button>
        </div>

        <button className="flex items-center gap-1 text-[11px] text-purple-400/60 hover:text-rose-400 transition-colors">
          <Flag className="h-3 w-3" />
          <span>Report</span>
        </button>
      </div>

      {showComments && (
        <div className="mt-3 border-t border-purple-900/40 pt-3 space-y-2 text-xs">
          <div className="rounded-lg bg-slate-900/60 p-2.5 border border-purple-900/30">
            <span className="font-semibold text-fuchsia-300 block mb-0.5">Sarah M.</span>
            <p className="text-purple-200/80">Thank you for sharing this update! Really helpful info.</p>
          </div>
          <div className="rounded-lg bg-slate-900/60 p-2.5 border border-purple-900/30">
            <span className="font-semibold text-fuchsia-300 block mb-0.5">Community Admin</span>
            <p className="text-purple-200/80">Report verified and logged into location risk engine.</p>
          </div>
        </div>
      )}
    </div>
  );
}

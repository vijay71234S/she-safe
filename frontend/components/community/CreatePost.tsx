"use client";

import { useState } from "react";
import { MessageSquarePlus, Send } from "lucide-react";
import { createCommunityPost } from "@/services/communityService";

interface CreatePostProps {
  onPostCreated?: () => void;
}

export function CreatePost({ onPostCreated }: CreatePostProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState<any>("Advice");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;
    setSubmitting(true);
    await createCommunityPost({ title, content, category });
    setTitle("");
    setContent("");
    setSubmitting(false);
    if (onPostCreated) onPostCreated();
  };

  return (
    <div className="glass-panel rounded-2xl p-5 border border-purple-800/30">
      <h3 className="text-base font-bold text-white flex items-center gap-2 mb-3">
        <MessageSquarePlus className="h-5 w-5 text-fuchsia-400" />
        <span>Create Community Post</span>
      </h3>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2">
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Post title or topic summary..."
              className="w-full rounded-lg bg-slate-900 border border-purple-800/50 px-3 py-2 text-xs text-white placeholder-purple-400/50 focus:outline-none focus:border-fuchsia-500"
            />
          </div>
          <div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg bg-slate-900 border border-purple-800/50 px-3 py-2 text-xs text-white focus:outline-none focus:border-fuchsia-500"
            >
              <option value="Safety Alert">Safety Alert</option>
              <option value="Advice">Advice & Tips</option>
              <option value="Education">Education</option>
              <option value="Empowerment">Empowerment</option>
              <option value="Events">Events</option>
              <option value="General">General Discussion</option>
            </select>
          </div>
        </div>

        <textarea
          required
          rows={3}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Share safety recommendations, supportive thoughts, or neighborhood updates..."
          className="w-full rounded-xl bg-slate-900 border border-purple-800/50 p-3 text-xs text-white placeholder-purple-400/50 focus:outline-none focus:border-fuchsia-500"
        />

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-2 text-xs font-bold text-white shadow-md hover:from-purple-500 hover:to-fuchsia-500 transition-all"
          >
            <Send className="h-3.5 w-3.5" />
            <span>{submitting ? "Posting..." : "Publish Post"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

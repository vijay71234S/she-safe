"use client";

import { useState, useEffect } from "react";
import { CommunityPost } from "@/types/organization";
import { getCommunityPosts } from "@/services/communityService";
import { PostCard } from "@/components/community/PostCard";
import { CreatePost } from "@/components/community/CreatePost";
import { Users, Filter } from "lucide-react";

export default function CommunityForumPage() {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const loadPosts = () => {
    getCommunityPosts().then(setPosts);
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const categories = ["All", "Safety Alert", "Advice", "Education", "Empowerment", "Events", "General"];

  const filtered = selectedCategory === "All"
    ? posts
    : posts.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-purple-800/40">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <Users className="h-6 w-6 text-indigo-400" />
          <span>Moderated Women Community Forum</span>
        </h1>
        <p className="text-xs text-purple-300/80 mt-1">
          A supportive, moderated community to share peer advice, local safety alerts, and empowerment events.
        </p>
      </div>

      <CreatePost onPostCreated={loadPosts} />

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              selectedCategory === cat
                ? "bg-fuchsia-600 text-white shadow-md"
                : "bg-slate-900/80 text-purple-300 border border-purple-800/40 hover:bg-purple-900/40"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}

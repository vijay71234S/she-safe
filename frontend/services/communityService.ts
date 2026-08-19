import { CommunityPost } from "@/types/organization";
import { fetchApi } from "@/lib/api";

const DEMO_POSTS: CommunityPost[] = [
  {
    id: "post-1",
    user_id: "demo-user-123",
    title: "Tip: Best safety apps and location check-in habits",
    content: "Always share live tracking with at least 2 trusted contacts when riding late-night rideshares. Stay vigilant!",
    category: "Advice",
    status: "approved",
    created_at: new Date(Date.now() - 7200000).toISOString(),
    comments_count: 4,
  },
  {
    id: "post-2",
    user_id: "demo-user-123",
    title: "Unlit street lights on 4th Ave sub-station",
    content: "Heads up to everyone commuting late near 4th Ave sub-station: street lights are currently out.",
    category: "Safety Alert",
    status: "approved",
    created_at: new Date(Date.now() - 3600000 * 18).toISOString(),
    comments_count: 2,
  },
  {
    id: "post-3",
    user_id: "demo-user-123",
    title: "Women in STEM Mentorship Circle starting next month",
    content: "We are organizing a weekly peer-mentorship circle for young women starting tech careers. Drop a comment to join!",
    category: "Empowerment",
    status: "approved",
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
    comments_count: 7,
  },
];

export async function getCommunityPosts(): Promise<CommunityPost[]> {
  try {
    return await fetchApi<CommunityPost[]>("/community/posts");
  } catch {
    return DEMO_POSTS;
  }
}

export async function createCommunityPost(post: Partial<CommunityPost>): Promise<CommunityPost> {
  const newPost: CommunityPost = {
    id: `post-${Date.now()}`,
    user_id: "demo-user-123",
    title: post.title || "Community Post",
    content: post.content || "",
    category: post.category || "General",
    status: "approved",
    created_at: new Date().toISOString(),
    comments_count: 0,
  };
  DEMO_POSTS.unshift(newPost);
  return newPost;
}

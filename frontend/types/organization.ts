export interface NGOOrganization {
  id: string;
  name: string;
  description: string;
  type: string;
  phone?: string;
  email: string;
  website?: string;
  location?: string;
  verified: boolean;
  created_at?: string;
}

export interface SupportRequest {
  id: string;
  user_id: string;
  category: string;
  description: string;
  status: "pending" | "in_progress" | "resolved" | "closed";
  assigned_organization?: string;
  created_at: string;
}

export interface CommunityPost {
  id: string;
  user_id: string;
  title: string;
  content: string;
  category: "Safety Alert" | "Advice" | "Education" | "Empowerment" | "Events" | "General";
  status: "pending" | "approved" | "flagged" | "removed";
  created_at: string;
  comments_count?: number;
}

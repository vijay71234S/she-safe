export type UserRole = "user" | "admin" | "organization";

export interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  phone?: string;
  date_of_birth?: string;
  gender?: string;
  profile_image?: string;
  role: UserRole;
  created_at: string;
  updated_at?: string;
}

export interface AuthState {
  user: UserProfile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

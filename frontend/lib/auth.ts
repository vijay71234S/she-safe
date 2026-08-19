import { UserProfile } from "@/types/auth";

export function getStoredUser(): UserProfile | null {
  if (typeof window === "undefined") return null;
  const userStr = localStorage.getItem("shesafe_user");
  if (!userStr) return null;
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
}

export function setStoredUser(user: UserProfile) {
  if (typeof window !== "undefined") {
    localStorage.setItem("shesafe_user", JSON.stringify(user));
  }
}

export function clearStoredUser() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("shesafe_user");
    localStorage.removeItem("shesafe_token");
  }
}

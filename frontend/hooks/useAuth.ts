"use client";

import { useState, useEffect } from "react";
import { UserProfile } from "@/types/auth";
import { getStoredUser, setStoredUser, clearStoredUser } from "@/lib/auth";

export function useAuth() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedUser = getStoredUser();
    if (savedUser) {
      setUser(savedUser);
    } else {
      // Default demo user fallback for seamless exploration
      const demoUser: UserProfile = {
        id: "demo-user-123",
        full_name: "Elena Rostova",
        email: "elena@shesafe.demo",
        phone: "+1 (555) 019-2834",
        role: "user",
        created_at: new Date().toISOString(),
      };
      setUser(demoUser);
      setStoredUser(demoUser);
    }
    setIsLoading(false);
  }, []);

  const login = (newUser: UserProfile) => {
    setUser(newUser);
    setStoredUser(newUser);
  };

  const logout = () => {
    setUser(null);
    clearStoredUser();
  };

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    role: user?.role || "user",
    login,
    logout,
  };
}

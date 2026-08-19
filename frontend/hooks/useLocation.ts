"use client";

import { useState, useEffect } from "react";
import { UserLocation } from "@/types/emergency";
import { DEFAULT_CENTER } from "@/lib/maps";

export function useLocation() {
  const [location, setLocation] = useState<UserLocation>({
    latitude: DEFAULT_CENTER.lat,
    longitude: DEFAULT_CENTER.lng,
    accuracy: 15,
    timestamp: Date.now(),
    isSharing: false,
  });
  const [error, setError] = useState<string | null>(null);

  const requestLocation = () => {
    if (typeof window !== "undefined" && "geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: position.timestamp,
            isSharing: true,
          });
          setError(null);
        },
        (err) => {
          console.warn("Geolocation permission error, using default coordinates:", err.message);
          setError("Location access denied or unavailable. Using default safety coordinates.");
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    }
  };

  const stopSharing = () => {
    setLocation((prev) => ({ ...prev, isSharing: false }));
  };

  useEffect(() => {
    requestLocation();
  }, []);

  return {
    location,
    error,
    requestLocation,
    stopSharing,
  };
}

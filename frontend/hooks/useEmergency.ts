"use client";

import { useState } from "react";
import { EmergencyEvent } from "@/types/emergency";
import { fetchApi } from "@/lib/api";

export function useEmergency() {
  const [activeEvent, setActiveEvent] = useState<EmergencyEvent | null>(null);
  const [isTriggering, setIsTriggering] = useState(false);

  const triggerSOS = async (latitude: number, longitude: number) => {
    setIsTriggering(true);
    try {
      const res = await fetchApi<{ event_id: string; status: string; timestamp: string }>("/emergency/trigger", {
        method: "POST",
        body: JSON.stringify({ latitude, longitude }),
      });

      const newEvent: EmergencyEvent = {
        id: res.event_id,
        user_id: "demo-user-123",
        latitude,
        longitude,
        status: "active",
        triggered_at: res.timestamp || new Date().toISOString(),
      };
      setActiveEvent(newEvent);
      return newEvent;
    } catch {
      // Client-side fallback if backend is offline
      const newEvent: EmergencyEvent = {
        id: `sos-${Date.now()}`,
        user_id: "demo-user-123",
        latitude,
        longitude,
        status: "active",
        triggered_at: new Date().toISOString(),
      };
      setActiveEvent(newEvent);
      return newEvent;
    } finally {
      setIsTriggering(false);
    }
  };

  const cancelSOS = async () => {
    if (activeEvent) {
      try {
        await fetchApi(`/emergency/cancel/${activeEvent.id}`, { method: "POST" });
      } catch {
        // Fallback
      }
    }
    setActiveEvent(null);
  };

  return {
    activeEvent,
    isTriggering,
    triggerSOS,
    cancelSOS,
  };
}

export type EmergencyStatus = "active" | "cancelled" | "resolved";

export interface EmergencyContact {
  id: string;
  user_id: string;
  name: string;
  phone: string;
  relationship: string;
  priority: number;
  created_at: string;
}

export interface EmergencyEvent {
  id: string;
  user_id: string;
  latitude: number;
  longitude: number;
  status: EmergencyStatus;
  triggered_at: string;
  resolved_at?: string;
}

export interface UserLocation {
  latitude: number;
  longitude: number;
  accuracy?: number;
  timestamp?: number;
  isSharing: boolean;
}

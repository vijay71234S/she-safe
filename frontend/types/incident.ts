export type IncidentCategory =
  | "harassment"
  | "stalking"
  | "unsafe_area"
  | "domestic_violence"
  | "cybercrime"
  | "workplace"
  | "other";

export type IncidentStatus = "pending" | "verified" | "rejected" | "resolved";

export type SeverityLevel = "low" | "medium" | "high" | "critical";

export interface IncidentReport {
  id: string;
  user_id?: string;
  category: IncidentCategory;
  description: string;
  latitude: number;
  longitude: number;
  incident_time: string;
  evidence_url?: string;
  status: IncidentStatus;
  severity: SeverityLevel;
  is_public?: boolean;
  is_anonymous?: boolean;
  created_at: string;
}

export interface SafetyLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  safety_score: number;
  incident_count: number;
  lighting_score: number;
  crowd_score: number;
  police_distance: number;
  location_type: string;
  updated_at?: string;
}

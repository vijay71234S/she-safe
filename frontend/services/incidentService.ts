import { IncidentReport } from "@/types/incident";
import { fetchApi } from "@/lib/api";

const DEMO_INCIDENTS: IncidentReport[] = [
  {
    id: "inc-101",
    category: "unsafe_area",
    description: "Poor street lighting and broken security camera along North walkway.",
    latitude: 40.7080,
    longitude: -74.0150,
    incident_time: new Date(Date.now() - 86400000).toISOString(),
    status: "verified",
    severity: "medium",
    is_public: true,
    is_anonymous: false,
    created_at: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: "inc-102",
    category: "harassment",
    description: "Verbal catcalling reported near sub-station bus exit.",
    latitude: 40.7200,
    longitude: -74.0100,
    incident_time: new Date(Date.now() - 3600000 * 5).toISOString(),
    status: "verified",
    severity: "high",
    is_public: true,
    is_anonymous: true,
    created_at: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
];

export async function getIncidents(): Promise<IncidentReport[]> {
  try {
    return await fetchApi<IncidentReport[]>("/incidents");
  } catch {
    return DEMO_INCIDENTS;
  }
}

export async function submitIncidentReport(data: Partial<IncidentReport>): Promise<IncidentReport> {
  try {
    return await fetchApi<IncidentReport>("/incidents", {
      method: "POST",
      body: JSON.stringify(data),
    });
  } catch {
    const newInc: IncidentReport = {
      id: `inc-${Date.now()}`,
      category: data.category || "unsafe_area",
      description: data.description || "",
      latitude: data.latitude || 40.7128,
      longitude: data.longitude || -74.0060,
      incident_time: new Date().toISOString(),
      status: "pending",
      severity: data.severity || "medium",
      is_public: data.is_public ?? true,
      is_anonymous: data.is_anonymous ?? false,
      evidence_url: data.evidence_url,
      created_at: new Date().toISOString(),
    };
    DEMO_INCIDENTS.unshift(newInc);
    return newInc;
  }
}

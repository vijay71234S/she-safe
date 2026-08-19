import { SafetyLocation } from "@/types/incident";
import { fetchApi } from "@/lib/api";

const DEMO_SAFETY_LOCATIONS: SafetyLocation[] = [
  {
    id: "loc-1",
    name: "Central Transit Hub & Plaza",
    latitude: 40.7128,
    longitude: -74.0060,
    safety_score: 88,
    incident_count: 2,
    lighting_score: 9,
    crowd_score: 9,
    police_distance: 0.4,
    location_type: "safe_zone",
  },
  {
    id: "loc-2",
    name: "North District Commerce St",
    latitude: 40.7200,
    longitude: -74.0100,
    safety_score: 65,
    incident_count: 8,
    lighting_score: 6,
    crowd_score: 7,
    police_distance: 1.2,
    location_type: "moderate_risk",
  },
  {
    id: "loc-3",
    name: "West Park Walkway",
    latitude: 40.7080,
    longitude: -74.0150,
    safety_score: 42,
    incident_count: 15,
    lighting_score: 3,
    crowd_score: 3,
    police_distance: 2.5,
    location_type: "high_risk",
  },
];

export async function getSafetyLocations(): Promise<SafetyLocation[]> {
  try {
    return await fetchApi<SafetyLocation[]>("/safety/locations");
  } catch {
    return DEMO_SAFETY_LOCATIONS;
  }
}

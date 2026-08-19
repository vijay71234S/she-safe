import { UserProfile } from "./auth";
import { EmergencyContact, EmergencyEvent } from "./emergency";
import { IncidentReport, SafetyLocation } from "./incident";
import { NGOOrganization, SupportRequest, CommunityPost } from "./organization";
import { JobListing, CourseItem, ScholarshipItem, MentorProfile, SelfDefenseLesson, LegalResource } from "./empowerment";

export interface Database {
  public: {
    Tables: {
      profiles: { Row: UserProfile };
      emergency_contacts: { Row: EmergencyContact };
      emergency_events: { Row: EmergencyEvent };
      incidents: { Row: IncidentReport };
      safety_locations: { Row: SafetyLocation };
      community_posts: { Row: CommunityPost };
      jobs: { Row: JobListing };
      courses: { Row: CourseItem };
      scholarships: { Row: ScholarshipItem };
      mentors: { Row: MentorProfile };
      organizations: { Row: NGOOrganization };
      self_defense_lessons: { Row: SelfDefenseLesson };
      legal_resources: { Row: LegalResource };
      support_requests: { Row: SupportRequest };
    };
  };
}

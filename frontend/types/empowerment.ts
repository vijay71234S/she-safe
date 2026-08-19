export interface JobListing {
  id: string;
  title: string;
  company: string;
  description: string;
  location: string;
  employment_type: string;
  salary_range?: string;
  application_url: string;
  created_at?: string;
}

export interface CourseItem {
  id: string;
  title: string;
  description: string;
  provider: string;
  level: string;
  duration?: string;
  course_url: string;
  created_at?: string;
}

export interface ScholarshipItem {
  id: string;
  title: string;
  provider: string;
  description: string;
  eligibility: string;
  deadline?: string;
  application_url: string;
}

export interface MentorProfile {
  id: string;
  name: string;
  expertise: string;
  bio: string;
  profile_image?: string;
  verified: boolean;
  created_at?: string;
}

export interface SelfDefenseLesson {
  id: string;
  title: string;
  description: string;
  video_url: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  created_at?: string;
}

export interface LegalResource {
  id: string;
  title: string;
  category: "Workplace Safety" | "Cyber Safety" | "Domestic Abuse" | "Stalking" | "Harassment" | "Online Safety" | "Reporting Procedures";
  description: string;
  source_url?: string;
  created_at?: string;
}

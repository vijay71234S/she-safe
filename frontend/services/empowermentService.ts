import { JobListing, CourseItem, ScholarshipItem, MentorProfile, SelfDefenseLesson, LegalResource } from "@/types/empowerment";
import { fetchApi } from "@/lib/api";

const DEMO_JOBS: JobListing[] = [
  {
    id: "job-1",
    title: "Junior Software Developer",
    company: "EmpowerTech Corp",
    description: "Full-time remote entry level software engineering role tailored for women in tech graduates.",
    location: "Remote / New York",
    employment_type: "Full-time",
    salary_range: "$75,000 - $90,000",
    application_url: "https://example.com/jobs/dev-1",
  },
  {
    id: "job-2",
    title: "Cybersecurity Analyst Apprentice",
    company: "SecureHer Solutions",
    description: "Apprenticeship program providing mentorship and hands-on SOC training.",
    location: "Hybrid / Chicago",
    employment_type: "Full-time",
    salary_range: "$65,000 - $80,000",
    application_url: "https://example.com/jobs/cyber-2",
  },
  {
    id: "job-3",
    title: "Community Outreach Lead",
    company: "SafeSpaces Alliance",
    description: "Lead community engagement workshops and legal awareness campaigns.",
    location: "On-site / San Francisco",
    employment_type: "Part-time",
    salary_range: "$35/hr",
    application_url: "https://example.com/jobs/outreach-3",
  },
];

const DEMO_COURSES: CourseItem[] = [
  {
    id: "course-1",
    title: "Digital Safety & Online Privacy Mastery",
    description: "Learn how to secure personal devices, encrypt communications, and prevent cyber stalking.",
    provider: "SHE-SAFE Academy",
    level: "Beginner",
    duration: "4 hours",
    course_url: "https://example.com/courses/digital-safety",
  },
  {
    id: "course-2",
    title: "Financial Independence & Wealth Building",
    description: "Comprehensive guide to budgeting, investing, saving, and financial independence.",
    provider: "Global Women Fund",
    level: "Beginner",
    duration: "6 hours",
    course_url: "https://example.com/courses/financial-literacy",
  },
];

const DEMO_SCHOLARSHIPS: ScholarshipItem[] = [
  {
    id: "sch-1",
    title: "Women in STEM Future Leaders Grant",
    provider: "TechEmpower Foundation",
    description: "$10,000 tuition grant for undergraduate women pursuing Computer Science or Engineering.",
    eligibility: "Enrolled full-time in STEM degree with min 3.0 GPA",
    deadline: "2026-11-30",
    application_url: "https://example.com/scholarships/stem-2026",
  },
  {
    id: "sch-2",
    title: "Second Chance Education Fund",
    provider: "Grace Hope Foundation",
    description: "$5,000 grant supporting women returning to higher education after career breaks.",
    eligibility: "Open to women aged 25+ re-entering college",
    deadline: "2026-12-15",
    application_url: "https://example.com/scholarships/second-chance",
  },
];

const DEMO_MENTORS: MentorProfile[] = [
  {
    id: "men-1",
    name: "Dr. Evelyn Carter",
    expertise: "Cybersecurity & Tech Leadership",
    bio: "Principal Security Architect with 15+ years experience advocate for women in STEM.",
    verified: true,
  },
  {
    id: "men-2",
    name: "Maya Lin, Esq.",
    expertise: "Women Workplace Rights & Legal Aid",
    bio: "Human rights attorney specializing in workplace discrimination and legal advocacy.",
    verified: true,
  },
];

const DEMO_LESSONS: SelfDefenseLesson[] = [
  {
    id: "les-1",
    title: "Basic Awareness & De-escalation Signals",
    description: "Fundamental situational awareness techniques, posture, and verbal boundary setting.",
    video_url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    difficulty: "Beginner",
    duration: "8 mins",
  },
  {
    id: "les-2",
    title: "Escaping Wrist Holds & Rear Grabs",
    description: "Step-by-step leverage techniques to quickly break free from wrist and arm grips.",
    video_url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    difficulty: "Beginner",
    duration: "12 mins",
  },
  {
    id: "les-3",
    title: "Vulnerable Target Strikes & Neutralization",
    description: "Targeting high-impact vulnerable areas (eyes, throat, groin) for emergency defense.",
    video_url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    difficulty: "Intermediate",
    duration: "15 mins",
  },
];

const DEMO_LEGAL: LegalResource[] = [
  {
    id: "leg-1",
    title: "Understanding Workplace Sexual Harassment Laws",
    category: "Workplace Safety",
    description: "Complete breakdown of Title VII protections, employer responsibilities, and step-by-step grievance reporting.",
    source_url: "https://www.eeoc.gov",
  },
  {
    id: "leg-2",
    title: "Cyber Stalking & Online Harassment Legal Remedies",
    category: "Cyber Safety",
    description: "How to collect evidence, file digital restraining orders, and report online threats under cybercrime statutes.",
    source_url: "https://www.cybercrime.gov",
  },
  {
    id: "leg-3",
    title: "Emergency Restraining Orders & Injunctions",
    category: "Domestic Abuse",
    description: "Guide to obtaining immediate ex-parte temporary protective orders and police enforcement.",
    source_url: "https://www.womenslaw.org",
  },
];

export async function getJobs(): Promise<JobListing[]> {
  try {
    return await fetchApi<JobListing[]>("/jobs");
  } catch {
    return DEMO_JOBS;
  }
}

export async function getCourses(): Promise<CourseItem[]> {
  try {
    return await fetchApi<CourseItem[]>("/courses");
  } catch {
    return DEMO_COURSES;
  }
}

export async function getScholarships(): Promise<ScholarshipItem[]> {
  return DEMO_SCHOLARSHIPS;
}

export async function getMentors(): Promise<MentorProfile[]> {
  return DEMO_MENTORS;
}

export async function getSelfDefenseLessons(): Promise<SelfDefenseLesson[]> {
  return DEMO_LESSONS;
}

export async function getLegalResources(): Promise<LegalResource[]> {
  return DEMO_LEGAL;
}

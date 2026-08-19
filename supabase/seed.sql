-- DEMO SEED DATA FOR SHE-SAFE PLATFORM
-- Clearly labeled synthetic/demo data for development

-- 1. DEMO PROFILES (Note: UUIDs align with demo auth accounts)
INSERT INTO public.profiles (id, full_name, email, phone, gender, role) VALUES
('00000000-0000-0000-0000-000000000001', 'Elena Rostova', 'user@shesafe.demo', '+15550192834', 'Female', 'user'),
('00000000-0000-0000-0000-000000000002', 'Sarah Connor (Admin)', 'admin@shesafe.demo', '+15550199999', 'Female', 'admin'),
('00000000-0000-0000-0000-000000000003', 'Grace Hope Foundation', 'ngo@shesafe.demo', '+15550188888', 'Organization', 'organization')
ON CONFLICT (id) DO NOTHING;

-- 2. SAFETY LOCATIONS
INSERT INTO public.safety_locations (name, latitude, longitude, safety_score, incident_count, lighting_score, crowd_score, police_distance, location_type) VALUES
('Central Transit Hub & Plaza', 40.7128, -74.0060, 88, 2, 9, 9, 0.4, 'safe_zone'),
('North District Commerce St', 40.7200, -74.0100, 65, 8, 6, 7, 1.2, 'moderate_risk'),
('West Park Walkway', 40.7080, -74.0150, 42, 15, 3, 3, 2.5, 'high_risk'),
('University Campus Gate 1', 40.7300, -73.9950, 92, 1, 10, 8, 0.3, 'safe_zone'),
('East Side Industrial Corridor', 40.7150, -73.9800, 35, 22, 2, 2, 3.1, 'high_risk')
ON CONFLICT DO NOTHING;

-- 3. INCIDENTS (DEMO)
INSERT INTO public.incidents (user_id, category, description, latitude, longitude, status, severity, is_public, is_anonymous) VALUES
('00000000-0000-0000-0000-000000000001', 'unsafe_area', 'Poor street lighting and broken cameras near subway entrance.', 40.7080, -74.0150, 'verified', 'medium', true, false),
('00000000-0000-0000-0000-000000000001', 'harassment', 'Verbal harassment experienced near late night diner.', 40.7200, -74.0100, 'verified', 'high', true, true),
('00000000-0000-0000-0000-000000000001', 'cybercrime', 'Phishing attempt and online harassment via social media group.', 40.7128, -74.0060, 'pending', 'medium', false, true)
ON CONFLICT DO NOTHING;

-- 4. JOBS
INSERT INTO public.jobs (title, company, description, location, employment_type, salary_range, application_url) VALUES
('Junior Software Developer', 'EmpowerTech Corp', 'Full-time remote entry level software engineering role tailored for women in tech graduates.', 'Remote / New York', 'Full-time', '$75,000 - $90,000', 'https://example.com/jobs/dev-1'),
('Cybersecurity Analyst Apprentice', 'SecureHer Solutions', 'Apprenticeship program providing mentorship and hands-on SOC training.', 'Hybrid / Chicago', 'Full-time', '$65,000 - $80,000', 'https://example.com/jobs/cyber-2'),
('Community Outreach Specialist', 'SafeSpaces Alliance', 'Lead women empowerment and safety education workshops across local communities.', 'On-site / San Francisco', 'Part-time', '$30/hr', 'https://example.com/jobs/outreach-3')
ON CONFLICT DO NOTHING;

-- 5. COURSES
INSERT INTO public.courses (title, description, provider, level, duration, course_url) VALUES
('Digital Safety & Online Privacy Mastery', 'Learn how to secure personal devices, encrypt communications, and prevent cyber stalking.', 'SHE-SAFE Learning Academy', 'Beginner', '4 hours', 'https://example.com/courses/digital-safety'),
('Financial Literacy for Independent Women', 'Comprehensive guide to budgeting, investing, saving, and financial independence.', 'Global Women Fund', 'Beginner', '6 hours', 'https://example.com/courses/financial-literacy'),
('Leadership & Negotiation Strategies', 'Master workplace salary negotiation, communication, and executive presence.', 'Empower Academy', 'Intermediate', '8 hours', 'https://example.com/courses/leadership')
ON CONFLICT DO NOTHING;

-- 6. SCHOLARSHIPS
INSERT INTO public.scholarships (title, provider, description, eligibility, deadline, application_url) VALUES
('Women in STEM Future Leaders Grant', 'TechEmpower Foundation', '$10,000 tuition grant for undergraduate women pursuing Computer Science or Engineering.', 'Enrolled full-time in STEM degree with min 3.0 GPA', '2026-11-30', 'https://example.com/scholarships/stem-2026'),
('Second Chance Education Fund', 'Grace Hope Foundation', '$5,000 grant supporting women returning to higher education after career breaks.', 'Open to women aged 25+ re-entering college', '2026-12-15', 'https://example.com/scholarships/second-chance')
ON CONFLICT DO NOTHING;

-- 7. MENTORS
INSERT INTO public.mentors (name, expertise, bio, verified) VALUES
('Dr. Evelyn Carter', 'Cybersecurity & Tech Leadership', 'Principal Security Architect with 15+ years experience advocate for women in STEM.', true),
('Maya Lin, Esq.', 'Women Workplace Rights & Legal Aid', 'Human rights attorney specializing in workplace discrimination and legal advocacy.', true),
('Aisha Patel', 'Entrepreneurship & Career Growth', 'Founder of 2 social enterprise startups dedicated to empowering female founders.', true)
ON CONFLICT DO NOTHING;

-- 8. ORGANIZATIONS
INSERT INTO public.organizations (name, description, type, phone, email, website, location, verified) VALUES
('Grace Hope Foundation', 'Providing emergency shelter, counseling, and legal support for survivors of domestic violence.', 'NGO Shelter', '+1-800-555-SAFE', 'contact@gracehope.org', 'https://gracehope.org', 'New York, NY', true),
('Women Safety & Rights Legal Collective', 'Pro-bono legal counseling and legal rights education for women.', 'Legal Aid', '+1-800-555-LEGAL', 'help@womensrightslaw.org', 'https://womensrightslaw.org', 'Washington, DC', true)
ON CONFLICT DO NOTHING;

-- 9. SELF DEFENSE LESSONS
INSERT INTO public.self_defense_lessons (title, description, video_url, difficulty, duration) VALUES
('Basic Awareness & De-escalation Signals', 'Fundamental situational awareness techniques, posture, and verbal boundary setting.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'Beginner', '8 mins'),
('Escaping Wrist Holds & Rear Grabs', 'Step-by-step leverage techniques to quickly break free from wrist and arm grips.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'Beginner', '12 mins'),
('Vulnerable Target Strikes & Neutralization', 'Targeting high-impact vulnerable areas (eyes, throat, groin) for emergency defense.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'Intermediate', '15 mins'),
('Ground Escape & Defense Position', 'Defensive postures and escape mechanisms when knocked to the ground.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'Advanced', '18 mins')
ON CONFLICT DO NOTHING;

-- 10. LEGAL RESOURCES
INSERT INTO public.legal_resources (title, category, description, source_url) VALUES
('Understanding Workplace Sexual Harassment Laws', 'Workplace Safety', 'Complete breakdown of Title VII protections, employer responsibilities, and step-by-step grievance reporting.', 'https://www.eeoc.gov'),
('Cyber Stalking & Online Harassment Legal Remedies', 'Cyber Safety', 'How to collect evidence, file digital restraining orders, and report online threats under cybercrime statutes.', 'https://www.cybercrime.gov'),
('Emergency Restraining Orders & Protective Injunctions', 'Domestic Abuse', 'Guide to obtaining immediate ex-parte temporary protective orders and police enforcement.', 'https://www.womenslaw.org')
ON CONFLICT DO NOTHING;

-- 11. COMMUNITY POSTS
INSERT INTO public.community_posts (user_id, title, content, category, status) VALUES
('00000000-0000-0000-0000-000000000001', 'Tip: Best safety apps and location check-in habits', 'Always share live tracking with at least 2 trusted contacts when riding late-night rideshares. Stay vigilant!', 'Advice', 'approved'),
('00000000-0000-0000-0000-000000000001', 'Unlit street lights on 4th Ave sub-station', 'Heads up to everyone commuting late near 4th Ave sub-station: street lights are currently out.', 'Safety Alert', 'approved')
ON CONFLICT DO NOTHING;

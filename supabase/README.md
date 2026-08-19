# Supabase Setup Guide for SHE-SAFE

This directory contains the database schema migrations and seed scripts for the SHE-SAFE PostgreSQL database hosted on Supabase.

## Database Migrations
- `migrations/001_initial_schema.sql`: Contains all 16 relational tables (`profiles`, `incidents`, `emergency_events`, `safety_locations`, etc.), indexes, foreign key constraints, and Row Level Security (RLS) policies.
- `seed.sql`: Contains demo synthetic data for testing features without manual entry.

## Setup Instructions

### 1. Create a Supabase Project
1. Log in to [Supabase Console](https://app.supabase.com) and create a new project named `SHE-SAFE`.
2. Save your Project URL and Anon/Service-Role API Keys from **Project Settings -> API**.

### 2. Run Database Migrations
1. In Supabase Dashboard, open the **SQL Editor**.
2. Copy the contents of `migrations/001_initial_schema.sql` and run the script.
3. (Optional) Run `seed.sql` to populate demo data.

### 3. Supabase Storage Setup
1. In Supabase Dashboard, navigate to **Storage**.
2. Create a public/private bucket named `evidence_files` for incident evidence uploads.
3. Set RLS policy allowing authenticated users to upload files and download their own submissions.

### 4. Row Level Security Overview
- `profiles`: Public viewable basic details; users update their own profiles.
- `emergency_events` & `emergency_contacts`: Strictly restricted to owner user.
- `incidents`: Public can read verified public incidents; users view/submit their own.
- `support_requests`: Accessible only by reporting user and assigned NGO organization.
- `community_posts`: Moderated content viewable by all users once approved.

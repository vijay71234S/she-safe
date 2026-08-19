import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
  full_name: z.string().min(2, "Full name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  emergency_contact_name: z.string().min(2, "Emergency contact name required"),
  emergency_contact_phone: z.string().min(10, "Emergency contact phone required"),
  relationship: z.string().optional(),
});

export const incidentReportSchema = z.object({
  category: z.enum([
    "harassment",
    "stalking",
    "unsafe_area",
    "domestic_violence",
    "cybercrime",
    "workplace",
    "other",
  ]),
  description: z.string().min(10, "Please provide a detailed description (at least 10 characters)"),
  latitude: z.number(),
  longitude: z.number(),
  severity: z.enum(["low", "medium", "high", "critical"]),
  is_public: z.boolean().default(true),
  is_anonymous: z.boolean().default(false),
  evidence_url: z.string().optional(),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type IncidentReportFormData = z.infer<typeof incidentReportSchema>;

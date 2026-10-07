import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().trim().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters").max(128),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Enter a valid email"),
});

export const resetPasswordSchema = z.object({
  password: z.string().min(6, "Password must be at least 6 characters").max(128),
  confirmPassword: z.string().min(6, "Confirm Password is required"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const resumeSchema = z.object({
  title: z.string().trim().max(120).optional().default("Untitled Resume"),
  template: z.string().optional().default("modern"),
  accent: z.string().optional().default("#2563eb"),
  personal: z.any().optional(),
  experience: z.any().optional(),
  education: z.any().optional(),
  projects: z.any().optional(),
  certifications: z.any().optional(),
  skills: z.any().optional(),
  languages: z.any().optional(),
  lastScore: z.any().optional(),
}).passthrough();

export const analyzeSchema = z.object({
  resumeId: z.string().optional(),
  resume: z.any().optional(),
  jobDescription: z.string().trim().min(1, "Paste a job description to analyze against"),
});

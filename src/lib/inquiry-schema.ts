import { z } from "zod";

export const SERVICE_OPTIONS = [
  "Product Promos & 3D Motion",
  "Reels & IG Management",
  "Web Design & UI/UX",
  "Web Development (Next.js)",
  "SEO & Paid Growth",
  "Full-Stack Agency Retainer",
] as const;

export const BUDGET_OPTIONS = [
  "$5k – $15k",
  "$15k – $35k",
  "$35k – $75k",
  "$75k+",
] as const;

export const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email or contact address.")
    .max(160, "Contact address must be 160 characters or fewer."),
  service: z.string().trim().min(2, "Select a service focus.").max(80),
  budget: z.enum(BUDGET_OPTIONS, {
    errorMap: () => ({ message: "Select an estimated budget range." }),
  }),
  scope: z
    .string()
    .trim()
    .min(10, "Share a quick note about your campaign or site goals.")
    .max(2000, "Project notes must be 2,000 characters or fewer."),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

import { z } from "zod";

/** Shared by the client form and the API route so validation never drifts. */
export const SERVICE_OPTIONS = [
  "Website Development",
  "Software Development",
  "AI & Business Automation",
  "Digital Marketing",
  "QA & Test Automation",
  "UI & Digital Experience",
  "Not sure yet",
] as const;

export const BUDGET_OPTIONS = [
  "Under ₹25,000",
  "₹25,000 – ₹1,00,000",
  "₹1,00,000 – ₹3,00,000",
  "Above ₹3,00,000",
  "Under US$1,000",
  "US$1,000 – US$5,000",
  "Above US$5,000",
  "Prefer to discuss",
] as const;

export const contactSchema = z.object({
  fullName: z.string({ error: "Enter your full name." }).trim().min(2, "Enter your full name.").max(120, "Name is too long."),
  email: z.email({ error: "Enter a valid email address, like name@company.com." }).max(200),
  company: z.string().trim().max(160, "Company name is too long.").optional().or(z.literal("")),
  country: z.string({ error: "Enter your country." }).trim().min(2, "Enter your country.").max(80),
  service: z.enum(SERVICE_OPTIONS, { error: "Choose the service you need." }),
  budget: z.enum(BUDGET_OPTIONS).optional().or(z.literal("")),
  description: z
    .string({ error: "Describe your project in at least 30 characters." })
    .trim()
    .min(30, "Tell me a little more: at least 30 characters about the project.")
    .max(4000, "Keep the description under 4,000 characters."),
  consent: z.literal(true, { error: "Confirm you agree to be contacted about this enquiry." }),
  /** Honeypot: real users never see or fill this. */
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

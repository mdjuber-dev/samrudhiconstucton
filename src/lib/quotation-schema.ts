import { z } from "zod";

export const CONSTRUCTION_TYPE_VALUES = [
  "residential",
  "rental",
  "commercial",
  "turnkey",
  "excavation",
  "ready-mix-concrete",
  "layout-development",
  "renovation",
  "other",
] as const;

export const FLOOR_VALUES = ["1", "2", "3", "4", "5+", "undecided"] as const;

export const ENQUIRY_STATUS_VALUES = [
  "New",
  "Contacted",
  "Quotation Sent",
  "Converted",
  "Closed",
] as const;

export const enquiryStatusSchema = z.enum(ENQUIRY_STATUS_VALUES);

export const quotationSubmissionSchema = z.object({
  submission_key: z.string().uuid(),
  name: z.string().trim().min(2, "Enter your name.").max(100, "Name must be 100 characters or fewer."),
  phone: z
    .string()
    .trim()
    .min(10, "Enter a valid contact number.")
    .max(24, "Enter a valid contact number.")
    .regex(/^[+0-9(). -]+$/, "Use only numbers and standard phone punctuation.")
    .refine((value) => {
      const digits = value.replace(/\D/g, "").length;
      return digits >= 10 && digits <= 15;
    }, "Contact number must contain 10 to 15 digits."),
  email: z.string().trim().email("Enter a valid email address.").max(254, "Email must be 254 characters or fewer."),
  location: z.string().trim().min(2, "Enter the project location.").max(120, "Location must be 120 characters or fewer."),
  plot_size: z.string().trim().min(1, "Enter the plot size.").max(80, "Plot size must be 80 characters or fewer."),
  construction_type: z.enum(CONSTRUCTION_TYPE_VALUES),
  floors: z.enum(FLOOR_VALUES),
  estimated_budget: z.number().finite().min(0, "Budget cannot be negative.").max(1_000_000_000, "Enter a budget up to ₹1,000,000,000.").nullable(),
  website: z.string().max(200).default(""),
});

export type QuotationSubmission = z.infer<typeof quotationSubmissionSchema>;

export function isHoneypotFilled(value: string) {
  return value.trim().length > 0;
}
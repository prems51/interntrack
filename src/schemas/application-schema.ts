import { z } from "zod";

export const applicationSchema = z.object({
  companyName: z
    .string()
    .trim()
    .min(1, { message: "Company name is required." })
    .min(2, { message: "Company name must be at least 2 characters." })
    .max(100, { message: "Company name must not exceed 100 characters." }),
  role: z
    .string()
    .trim()
    .min(1, { message: "Role is required." })
    .min(2, { message: "Role must be at least 2 characters." })
    .max(100, { message: "Role must not exceed 100 characters." }),
  applicationDate: z
    .string()
    .min(1, { message: "Application date is required." })
    .refine((val) => {
      if (!val) return false;
      const date = new Date(val);
      const today = new Date();
      // Set to end of day to avoid timezone/current time mismatch issues
      today.setHours(23, 59, 59, 999);
      return date <= today;
    }, { message: "Application date cannot be in the future." }),
  status: z.enum(["Applied", "Interview", "Rejected", "Selected"], {
    message: "Please select a valid status.",
  }),
  applicationLink: z
    .string()
    .trim()
    .optional()
    .or(z.literal(""))
    .refine((val) => {
      if (!val) return true;
      try {
        // Must start with http:// or https:// to be a fully qualified URL in standard usage
        const url = new URL(val);
        return url.protocol === "http:" || url.protocol === "https:";
      } catch {
        return false;
      }
    }, { message: "Please enter a valid URL." }),
  notes: z
    .string()
    .max(1000, { message: "Notes must not exceed 1000 characters." })
    .optional()
    .or(z.literal("")),
});

export type ApplicationFormValues = z.infer<typeof applicationSchema>;

import { ApplicationStatus } from "@/types/application";

export const STORAGE_KEY = "interntrack-applications";

export const STATUS_OPTIONS: ApplicationStatus[] = [
  "Applied",
  "Interview",
  "Rejected",
  "Selected",
];

export const STATUS_COLORS: Record<ApplicationStatus, { bg: string; text: string; border: string }> = {
  Applied: {
    bg: "bg-blue-50/50 hover:bg-blue-50",
    text: "text-blue-700",
    border: "border-blue-200",
  },
  Interview: {
    bg: "bg-amber-50/50 hover:bg-amber-50",
    text: "text-amber-700",
    border: "border-amber-200",
  },
  Rejected: {
    bg: "bg-red-50/50 hover:bg-red-50",
    text: "text-red-700",
    border: "border-red-200",
  },
  Selected: {
    bg: "bg-green-50/50 hover:bg-green-50",
    text: "text-green-700",
    border: "border-green-200",
  },
};

export type ApplicationStatus =
  | "Applied"
  | "Interview"
  | "Rejected"
  | "Selected";

export interface Application {
  id: string;
  companyName: string;
  role: string;
  applicationDate: string;
  status: ApplicationStatus;
  applicationLink?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

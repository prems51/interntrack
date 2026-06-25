import { Application } from "@/types/application";
import { STORAGE_KEY } from "./constants";

export const isClient = () => typeof window !== "undefined";

export const loadApplications = (): Application[] => {
  if (!isClient()) return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    const parsed = JSON.parse(data);
    if (Array.isArray(parsed)) {
      return parsed as Application[];
    }
    return [];
  } catch (error) {
    console.error("Failed to load applications from localStorage:", error);
    return [];
  }
};

export const saveApplications = (applications: Application[]): boolean => {
  if (!isClient()) return false;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
    return true;
  } catch (error) {
    console.error("Failed to save applications to localStorage:", error);
    return false;
  }
};

export const clearApplications = (): boolean => {
  if (!isClient()) return false;
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error("Failed to clear localStorage:", error);
    return false;
  }
};

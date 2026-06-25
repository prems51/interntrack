"use client";

import { useEffect, useState } from "react";
import { loadApplications, saveApplications } from "@/lib/storage";
import { Application } from "@/types/application";

export function useLocalStorage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  // Read from storage on client-side mount
  useEffect(() => {
    const loaded = loadApplications();
    const timer = setTimeout(() => {
      setApplications(loaded);
      setIsHydrated(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const setAndSaveApplications = (
    newApps: Application[] | ((prev: Application[]) => Application[])
  ) => {
    setApplications((prev) => {
      const next = typeof newApps === "function" ? newApps(prev) : newApps;
      saveApplications(next);
      return next;
    });
  };

  return {
    applications,
    setApplications: setAndSaveApplications,
    isHydrated,
  };
}

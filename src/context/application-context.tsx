"use client";

import React, { createContext, useContext, useMemo, useCallback } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { Application } from "@/types/application";
import { ApplicationFormValues } from "@/schemas/application-schema";

interface ApplicationContextType {
  applications: Application[];
  isHydrated: boolean;
  addApplication: (values: ApplicationFormValues) => void;
  updateApplication: (id: string, values: ApplicationFormValues) => void;
  deleteApplication: (id: string) => void;
}

const ApplicationContext = createContext<ApplicationContextType | undefined>(
  undefined
);

export const ApplicationProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { applications, setApplications, isHydrated } = useLocalStorage();

  const addApplication = useCallback((values: ApplicationFormValues) => {
    const now = new Date().toISOString();
    const newApp: Application = {
      id: crypto.randomUUID(),
      companyName: values.companyName,
      role: values.role,
      applicationDate: values.applicationDate,
      status: values.status,
      applicationLink: values.applicationLink || undefined,
      notes: values.notes || undefined,
      createdAt: now,
      updatedAt: now,
    };
    setApplications((prev) => [newApp, ...prev]);
  }, [setApplications]);

  const updateApplication = useCallback((id: string, values: ApplicationFormValues) => {
    const now = new Date().toISOString();
    setApplications((prev) =>
      prev.map((app) =>
        app.id === id
          ? {
              ...app,
              companyName: values.companyName,
              role: values.role,
              applicationDate: values.applicationDate,
              status: values.status,
              applicationLink: values.applicationLink || undefined,
              notes: values.notes || undefined,
              updatedAt: now,
            }
          : app
      )
    );
  }, [setApplications]);

  const deleteApplication = useCallback((id: string) => {
    setApplications((prev) => prev.filter((app) => app.id !== id));
  }, [setApplications]);

  const value = useMemo(
    () => ({
      applications,
      isHydrated,
      addApplication,
      updateApplication,
      deleteApplication,
    }),
    [applications, isHydrated, addApplication, updateApplication, deleteApplication]
  );

  return (
    <ApplicationContext.Provider value={value}>
      {children}
    </ApplicationContext.Provider>
  );
};

export const useApplications = () => {
  const context = useContext(ApplicationContext);
  if (context === undefined) {
    throw new Error(
      "useApplications must be used within an ApplicationProvider"
    );
  }
  return context;
};

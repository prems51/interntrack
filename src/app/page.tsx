"use client";

import React, { useState } from "react";
import { useApplications } from "@/context/application-context";
import { Navbar } from "@/components/common/navbar";
import { PageContainer } from "@/components/common/page-container";
import { Footer } from "@/components/common/footer";
import { StatsCard } from "@/components/dashboard/stats-card";
import { AnalyticsChart } from "@/components/dashboard/analytics-chart";
import { ApplicationsTable } from "@/components/applications/applications-table";
import { ApplicationDialog } from "@/components/forms/application-dialog";
import { ApplicationForm } from "@/components/forms/application-form";
import { DeleteDialog } from "@/components/forms/delete-dialog";
import { ApplicationFormValues } from "@/schemas/application-schema";
import { Application } from "@/types/application";
import { toast } from "sonner";
import {
  ClipboardList,
  Send,
  Calendar,
  XCircle,
  CheckCircle2,
} from "lucide-react";

export default function DashboardPage() {
  const {
    applications,
    isHydrated,
    addApplication,
    updateApplication,
    deleteApplication,
  } = useApplications();

  // State management for dialogs
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingApp, setEditingApp] = useState<Application | null>(null);
  const [deletingAppId, setDeletingAppId] = useState<string | null>(null);

  // Find deleting application details
  const deletingApp = applications.find((app) => app.id === deletingAppId);

  // Compute counts for stats cards
  const stats = {
    total: applications.length,
    applied: applications.filter((a) => a.status === "Applied").length,
    interview: applications.filter((a) => a.status === "Interview").length,
    rejected: applications.filter((a) => a.status === "Rejected").length,
    selected: applications.filter((a) => a.status === "Selected").length,
  };

  const handleAddSubmit = (values: ApplicationFormValues) => {
    try {
      addApplication(values);
      setIsAddOpen(false);
      toast.success("Application added successfully!");
    } catch {
      toast.error("Failed to add application.");
    }
  };

  const handleEditSubmit = (values: ApplicationFormValues) => {
    if (!editingApp) return;
    try {
      updateApplication(editingApp.id, values);
      setEditingApp(null);
      toast.success("Application updated successfully!");
    } catch {
      toast.error("Failed to update application.");
    }
  };

  const handleDeleteConfirm = () => {
    if (!deletingAppId) return;
    try {
      deleteApplication(deletingAppId);
      setDeletingAppId(null);
      toast.success("Application deleted successfully!");
    } catch {
      toast.error("Failed to delete application.");
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/50">
      <Navbar onAddClick={() => setIsAddOpen(true)} />

      <PageContainer>
        <div className="space-y-8">
          {/* Dashboard Header */}
          <div className="space-y-1">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
              Internship Dashboard
            </h1>
            <p className="text-sm font-medium text-slate-500">
              Manage and track your internship applications in one clean,
              minimal workspace.
            </p>
          </div>

          {!isHydrated ? (
            // Skeleton loader while hydration completes
            <div className="space-y-8 animate-pulse">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-28 bg-slate-100 rounded-xl" />
                ))}
              </div>
              <div className="h-80 bg-slate-100 rounded-xl" />
              <div className="h-60 bg-slate-100 rounded-xl" />
            </div>
          ) : (
            // Hydrated Dashboard Content
            <>
              {/* Stats Cards Section */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <StatsCard
                  title="Total Applications"
                  value={stats.total}
                  icon={<ClipboardList size={18} />}
                  subtitle="overall volume"
                  accentColor="border-slate-200"
                />
                <StatsCard
                  title="Applied"
                  value={stats.applied}
                  icon={<Send size={18} />}
                  subtitle="pending response"
                  accentColor="border-blue-100"
                />
                <StatsCard
                  title="Interview"
                  value={stats.interview}
                  icon={<Calendar size={18} />}
                  subtitle="in progress"
                  accentColor="border-amber-100"
                />
                <StatsCard
                  title="Rejected"
                  value={stats.rejected}
                  icon={<XCircle size={18} />}
                  subtitle="not proceeding"
                  accentColor="border-red-100"
                />
                <StatsCard
                  title="Selected"
                  value={stats.selected}
                  icon={<CheckCircle2 size={18} />}
                  subtitle="offers received"
                  accentColor="border-green-100"
                />
              </div>

              {/* Analytics Section */}
              <AnalyticsChart applications={applications} />

              {/* Applications Table Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h2 className="text-lg font-bold text-slate-900">
                    Application History
                  </h2>
                  <span className="text-xs font-semibold text-slate-400">
                    Showing {applications.length} applications
                  </span>
                </div>
                <ApplicationsTable
                  applications={applications}
                  onEditClick={(app) => setEditingApp(app)}
                  onDeleteClick={(id) => setDeletingAppId(id)}
                  onAddClick={() => setIsAddOpen(true)}
                />
              </div>
            </>
          )}
        </div>
      </PageContainer>

      <Footer />

      {/* Add Application Dialog */}
      <ApplicationDialog
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        title="Add Application"
      >
        <ApplicationForm
          onSubmit={handleAddSubmit}
          onCancel={() => setIsAddOpen(false)}
        />
      </ApplicationDialog>

      {/* Edit Application Dialog */}
      <ApplicationDialog
        isOpen={!!editingApp}
        onClose={() => setEditingApp(null)}
        title="Edit Application"
      >
        {editingApp && (
          <ApplicationForm
            initialValues={editingApp}
            onSubmit={handleEditSubmit}
            onCancel={() => setEditingApp(null)}
            submitLabel="Update Application"
          />
        )}
      </ApplicationDialog>

      {/* Delete Confirmation Dialog */}
      {deletingApp && (
        <DeleteDialog
          isOpen={!!deletingAppId}
          onClose={() => setDeletingAppId(null)}
          onConfirm={handleDeleteConfirm}
          companyName={deletingApp.companyName}
          role={deletingApp.role}
        />
      )}
    </div>
  );
}

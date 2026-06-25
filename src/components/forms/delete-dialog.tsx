"use client";

import React from "react";
import { ApplicationDialog } from "./application-dialog";
import { AlertTriangle } from "lucide-react";

interface DeleteDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  companyName: string;
  role: string;
}

export const DeleteDialog: React.FC<DeleteDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  companyName,
  role,
}) => {
  return (
    <ApplicationDialog
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Application"
    >
      <div className="space-y-6">
        <div className="flex items-start gap-4">
          <div className="h-10 w-10 rounded-full bg-red-50 text-red-600 flex items-center justify-center flex-shrink-0">
            <AlertTriangle size={20} />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-slate-900">
              Are you sure you want to delete your application for{" "}
              <span className="font-bold">{role}</span> at{" "}
              <span className="font-bold">{companyName}</span>?
            </p>
            <p className="text-xs text-slate-500">
              This action cannot be undone. All tracking history for this
              application will be permanently removed.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-lg transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2.5 text-sm font-medium text-white bg-red-600 hover:bg-red-700 active:bg-red-800 rounded-lg transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </ApplicationDialog>
  );
};

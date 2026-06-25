"use client";

import React, { useState } from "react";
import {
  applicationSchema,
  ApplicationFormValues,
} from "@/schemas/application-schema";
import { STATUS_OPTIONS } from "@/lib/constants";

interface ApplicationFormProps {
  initialValues?: Partial<ApplicationFormValues>;
  onSubmit: (values: ApplicationFormValues) => void;
  onCancel: () => void;
  submitLabel?: string;
}

export const ApplicationForm: React.FC<ApplicationFormProps> = ({
  initialValues,
  onSubmit,
  onCancel,
  submitLabel = "Save Application",
}) => {
  const [formData, setFormData] = useState<ApplicationFormValues>({
    companyName: initialValues?.companyName || "",
    role: initialValues?.role || "",
    applicationDate:
      initialValues?.applicationDate || new Date().toISOString().split("T")[0],
    status: initialValues?.status || "Applied",
    applicationLink: initialValues?.applicationLink || "",
    notes: initialValues?.notes || "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = applicationSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        const path = err.path[0] as string;
        if (!fieldErrors[path]) {
          fieldErrors[path] = err.message;
        }
      });
      setErrors(fieldErrors);
    } else {
      onSubmit(result.data);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Company Name */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="companyName"
          className="text-xs font-semibold text-slate-700"
        >
          Company Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="companyName"
          name="companyName"
          value={formData.companyName}
          onChange={handleChange}
          placeholder="e.g. Google"
          className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 transition-all ${
            errors.companyName
              ? "border-red-300 focus:ring-red-100 focus:border-red-500"
              : "border-slate-200 focus:ring-blue-100 focus:border-blue-500"
          }`}
        />
        {errors.companyName && (
          <p className="text-xs text-red-600 font-medium">
            {errors.companyName}
          </p>
        )}
      </div>

      {/* Role */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="role" className="text-xs font-semibold text-slate-700">
          Role <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="role"
          name="role"
          value={formData.role}
          onChange={handleChange}
          placeholder="e.g. Software Engineer Intern"
          className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 transition-all ${
            errors.role
              ? "border-red-300 focus:ring-red-100 focus:border-red-500"
              : "border-slate-200 focus:ring-blue-100 focus:border-blue-500"
          }`}
        />
        {errors.role && (
          <p className="text-xs text-red-600 font-medium">{errors.role}</p>
        )}
      </div>

      {/* Grid: Date & Status */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Application Date */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="applicationDate"
            className="text-xs font-semibold text-slate-700"
          >
            Application Date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            id="applicationDate"
            name="applicationDate"
            value={formData.applicationDate}
            onChange={handleChange}
            max={new Date().toISOString().split("T")[0]}
            className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 transition-all ${
              errors.applicationDate
                ? "border-red-300 focus:ring-red-100 focus:border-red-500"
                : "border-slate-200 focus:ring-blue-100 focus:border-blue-500"
            }`}
          />
          {errors.applicationDate && (
            <p className="text-xs text-red-600 font-medium">
              {errors.applicationDate}
            </p>
          )}
        </div>

        {/* Status */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="status"
            className="text-xs font-semibold text-slate-700"
          >
            Status <span className="text-red-500">*</span>
          </label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className={`w-full px-3 py-2 text-sm border bg-white rounded-lg focus:outline-none focus:ring-2 transition-all cursor-pointer ${
              errors.status
                ? "border-red-300 focus:ring-red-100 focus:border-red-500"
                : "border-slate-200 focus:ring-blue-100 focus:border-blue-500"
            }`}
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          {errors.status && (
            <p className="text-xs text-red-600 font-medium">{errors.status}</p>
          )}
        </div>
      </div>

      {/* Application Link */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="applicationLink"
          className="text-xs font-semibold text-slate-700"
        >
          Application Link
        </label>
        <input
          type="text"
          id="applicationLink"
          name="applicationLink"
          value={formData.applicationLink}
          onChange={handleChange}
          placeholder="e.g. https://careers.google.com/..."
          className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 transition-all ${
            errors.applicationLink
              ? "border-red-300 focus:ring-red-100 focus:border-red-500"
              : "border-slate-200 focus:ring-blue-100 focus:border-blue-500"
          }`}
        />
        {errors.applicationLink && (
          <p className="text-xs text-red-600 font-medium">
            {errors.applicationLink}
          </p>
        )}
      </div>

      {/* Notes */}
      <div className="flex flex-col gap-1.5">
        <div className="flex justify-between items-center">
          <label
            htmlFor="notes"
            className="text-xs font-semibold text-slate-700"
          >
            Notes
          </label>
          <span className="text-[10px] text-slate-400 font-medium">
            {formData.notes?.length || 0} / 1000
          </span>
        </div>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          value={formData.notes}
          onChange={handleChange}
          placeholder="e.g. Referral from John, interview scheduled next Tuesday..."
          className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 transition-all resize-none ${
            errors.notes
              ? "border-red-300 focus:ring-red-100 focus:border-red-500"
              : "border-slate-200 focus:ring-blue-100 focus:border-blue-500"
          }`}
        />
        {errors.notes && (
          <p className="text-xs text-red-600 font-medium">{errors.notes}</p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-lg transition-colors cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-lg transition-colors shadow-sm focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
};

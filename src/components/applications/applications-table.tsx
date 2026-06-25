"use client";

import React, { useState, useMemo } from "react";
import { Application } from "@/types/application";
import { STATUS_OPTIONS } from "@/lib/constants";
import { StatusBadge } from "./status-badge";
import { Search, Edit2, Trash2, ExternalLink, Plus } from "lucide-react";

interface ApplicationsTableProps {
  applications: Application[];
  onEditClick: (app: Application) => void;
  onDeleteClick: (id: string) => void;
  onAddClick: () => void;
}

export const ApplicationsTable: React.FC<ApplicationsTableProps> = ({
  applications,
  onEditClick,
  onDeleteClick,
  onAddClick,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");

  // Date formatter (Outputs e.g. "22 Jun 2026")
  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;

    const day = date.getDate().toString().padStart(2, "0");
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const month = months[date.getMonth()];
    const year = date.getFullYear();

    return `${day} ${month} ${year}`;
  };

  // Filtered applications list
  const filteredApps = useMemo(() => {
    return applications.filter((app) => {
      const matchesSearch =
        app.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.role.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus =
        selectedStatus === "All" || app.status === selectedStatus;
      return matchesSearch && matchesStatus;
    });
  }, [applications, searchQuery, selectedStatus]);

  if (applications.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-10 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-all duration-200">
        <div className="h-12 w-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
          <Search size={22} />
        </div>
        <h3 className="text-base font-semibold text-slate-900 mb-1">
          No applications yet.
        </h3>
        <p className="text-sm text-slate-500 max-w-sm mb-6">
          Start tracking your internship journey by adding your first internship
          application.
        </p>
        <button
          onClick={onAddClick}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer shadow-sm shadow-blue-100"
        >
          <Plus size={16} />
          <span>Add Application</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search and Filters Section */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search size={18} />
          </span>
          <input
            type="text"
            placeholder="Search company or role..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 focus:border-blue-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
          />
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100/70 rounded-lg self-start md:self-auto overflow-x-auto max-w-full">
          <button
            onClick={() => setSelectedStatus("All")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer whitespace-nowrap ${
              selectedStatus === "All"
                ? "bg-blue-600 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
            }`}
          >
            All
          </button>
          {STATUS_OPTIONS.map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer whitespace-nowrap ${
                selectedStatus === status
                  ? "bg-blue-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Applications Data Rendering */}
      {filteredApps.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-all duration-200">
          <div className="h-10 w-10 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center mb-3">
            <Search size={18} />
          </div>
          <h3 className="text-sm font-semibold text-slate-800">
            No matching applications found.
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Try adjusting your search query or filters.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden md:block overflow-hidden bg-white border border-slate-200 rounded-xl shadow-sm">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50 text-[11px] font-bold tracking-wider uppercase text-slate-400">
                  <th className="py-4 px-6">Company</th>
                  <th className="py-4 px-6">Role</th>
                  <th className="py-4 px-6">Applied On</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                {filteredApps.map((app) => (
                  <tr
                    key={app.id}
                    className="group hover:bg-slate-50/40 transition-colors duration-150"
                  >
                    <td className="py-4 px-6 font-semibold text-slate-900">
                      <div className="flex items-center gap-1.5">
                        <span>{app.companyName}</span>
                        {app.applicationLink && (
                          <a
                            href={app.applicationLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-blue-600 transition-colors"
                            title="Go to application link"
                          >
                            <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-600">{app.role}</td>
                    <td className="py-4 px-6 text-slate-500 font-medium">
                      {formatDate(app.applicationDate)}
                    </td>
                    <td className="py-4 px-6">
                      <StatusBadge status={app.status} />
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-1 opacity-90 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-150">
                        <button
                          onClick={() => onEditClick(app)}
                          className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                          title="Edit application"
                        >
                          <Edit2 size={15} />
                        </button>
                        <button
                          onClick={() => onDeleteClick(app.id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          title="Delete application"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card Stack View */}
          <div className="block md:hidden space-y-4">
            {filteredApps.map((app) => (
              <div
                key={app.id}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-bold text-slate-900 text-base">
                        {app.companyName}
                      </h4>
                      {app.applicationLink && (
                        <a
                          href={app.applicationLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-400 hover:text-blue-600 transition-colors"
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                    <p className="text-sm text-slate-500 font-medium">
                      {app.role}
                    </p>
                  </div>
                  <StatusBadge status={app.status} />
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-50">
                  <div className="text-xs text-slate-400">
                    <span className="font-medium">Applied: </span>
                    <span className="text-slate-500 font-semibold">
                      {formatDate(app.applicationDate)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onEditClick(app)}
                      className="px-2.5 py-1.5 text-xs text-slate-600 hover:bg-slate-50 border border-slate-200 rounded-md transition-colors inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Edit2 size={12} />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => onDeleteClick(app.id)}
                      className="px-2.5 py-1.5 text-xs text-red-600 hover:bg-red-50 border border-red-100 rounded-md transition-colors inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 size={12} />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

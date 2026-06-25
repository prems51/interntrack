import React from "react";
import { ApplicationStatus } from "@/types/application";
import { STATUS_COLORS } from "@/lib/constants";

interface StatusBadgeProps {
  status: ApplicationStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const colors = STATUS_COLORS[status] || {
    bg: "bg-slate-50",
    text: "text-slate-700",
    border: "border-slate-200",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full border ${colors.bg} ${colors.text} ${colors.border} transition-colors duration-150`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current mr-1.5" />
      {status}
    </span>
  );
};

import React from "react";

interface StatsCardProps {
  title: string;
  value: number;
  icon?: React.ReactNode;
  subtitle?: string;
  accentColor?: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  icon,
  subtitle,
  accentColor = "border-slate-100",
}) => {
  return (
    <div
      className={`bg-white border ${accentColor} hover:border-slate-300 rounded-xl p-5 flex flex-col justify-between transition-all duration-200 shadow-xs hover:shadow-sm hover:scale-[1.01]`}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          {title}
        </span>
        {icon && <div className="text-slate-400">{icon}</div>}
      </div>

      <div className="mt-2.5 flex items-baseline gap-2">
        <span className="text-3xl font-bold tracking-tight text-slate-900">
          {value}
        </span>
        {subtitle && (
          <span className="text-xs font-medium text-slate-400">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
};

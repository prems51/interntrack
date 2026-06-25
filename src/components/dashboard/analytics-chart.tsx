"use client";

import React, { useEffect, useState } from "react";
import { Application } from "@/types/application";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Rectangle,
} from "recharts";

interface AnalyticsChartProps {
  applications: Application[];
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: {
      name: string;
      value: number;
      color: string;
    };
  }>;
  total?: number;
}

// Declared outside of render function to avoid react-hooks/static-components error
const CustomTooltip: React.FC<CustomTooltipProps> = ({
  active,
  payload,
  total = 0,
}) => {
  if (active && payload && payload.length) {
    const item = payload[0].payload;
    return (
      <div className="bg-slate-900 text-white px-3 py-2 text-xs font-semibold rounded-lg shadow-md border border-slate-800">
        <p className="font-bold">{item.name}</p>
        <p className="mt-0.5 text-slate-300">
          Applications: <span className="text-blue-400 font-bold">{item.value}</span> (
          {total > 0 ? Math.round((item.value / total) * 100) : 0}%)
        </p>
      </div>
    );
  }
  return null;
};

export const AnalyticsChart: React.FC<AnalyticsChartProps> = ({
  applications,
}) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Wrapped in setTimeout to avoid calling setState synchronously in effect
    const timer = setTimeout(() => {
      setIsClient(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Compute status counts
  const counts = {
    Applied: 0,
    Interview: 0,
    Rejected: 0,
    Selected: 0,
  };

  applications.forEach((app) => {
    if (counts[app.status] !== undefined) {
      counts[app.status]++;
    }
  });

  const total = applications.length;
  const successRate =
    total > 0 ? Math.round((counts.Selected / total) * 100) : 0;
  const rejectionRate =
    total > 0 ? Math.round((counts.Rejected / total) * 100) : 0;

  const data = [
    { name: "Applied", value: counts.Applied, color: "#2563EB" },
    { name: "Interview", value: counts.Interview, color: "#D97706" },
    { name: "Rejected", value: counts.Rejected, color: "#DC2626" },
    { name: "Selected", value: counts.Selected, color: "#16A34A" },
  ];

  if (total === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-8 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-all duration-200 min-h-[300px]">
        <p className="text-sm font-medium text-slate-400">
          Add applications to view analytics.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Chart Section */}
      <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between min-h-[300px]">
        <div className="mb-4">
          <h3 className="text-sm font-bold text-slate-800">
            Application Status Distribution
          </h3>
          <p className="text-xs text-slate-400">
            Visual breakdown of all internship applications
          </p>
        </div>

        <div className="h-[200px] w-full flex-1 min-h-0 min-w-0">
          {isClient ? (
            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0} initialDimension={{ width: 500, height: 200 }}>
              <BarChart
                data={data}
                margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
                
              >
                <XAxis
                  dataKey="name"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "#64748b", fontSize: 12, fontWeight: 500 }}
                />
                <YAxis
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "#64748b", fontSize: 12, fontWeight: 500 }}
                />
                <Tooltip
                  content={<CustomTooltip total={total} />}
                  cursor={{ fill: "#f8fafc", radius: 6 }}
                />
                <Bar
                  dataKey="value"
                  radius={[6, 6, 0, 0]}
                  barSize={40}
                  shape={(props: any) => {
                    const { fill, ...others } = props;
                    const color = props.payload?.color || "#2563EB";
                    return <Rectangle {...others} fill={color} />;
                  }}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full w-full bg-slate-50 animate-pulse rounded-lg" />
          )}
        </div>
      </div>

      {/* Metrics Section */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between min-h-[300px]">
        <div>
          <h3 className="text-sm font-bold text-slate-800">
            Calculated Metrics
          </h3>
          <p className="text-xs text-slate-400">
            Rates derived from total volume
          </p>
        </div>

        <div className="space-y-6 my-auto pt-4">
          {/* Success Rate */}
          <div className="space-y-2">
            <div className="flex justify-between items-baseline">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Success Rate
              </span>
              <span className="text-2xl font-bold text-green-600">
                {successRate}%
              </span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-green-600 rounded-full transition-all duration-500"
                style={{ width: `${successRate}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-400 leading-normal">
              Percentage of selected offers out of total applications.
            </p>
          </div>

          {/* Rejection Rate */}
          <div className="space-y-2">
            <div className="flex justify-between items-baseline">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Rejection Rate
              </span>
              <span className="text-2xl font-bold text-red-600">
                {rejectionRate}%
              </span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-red-600 rounded-full transition-all duration-500"
                style={{ width: `${rejectionRate}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-400 leading-normal">
              Percentage of rejections out of total applications.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

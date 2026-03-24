"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  ResponsiveContainer,
} from "recharts";
import type { RegionCount } from "@/types/stats";

interface HeadcountChartProps {
  data: RegionCount[];
}

/** Strip the "Engineering " prefix for chart labels. */
function shortLabel(region: string): string {
  return region.replace(/^Engineering\s*/i, "") || region;
}

export default function HeadcountChart({ data }: HeadcountChartProps) {
  const chartData = data.map((d) => ({
    ...d,
    shortLabel: shortLabel(d.region),
  }));

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
      <h2 className="text-slate-300 text-sm font-semibold uppercase tracking-widest mb-4">
        Headcount by Region
      </h2>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={chartData} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis
            dataKey="shortLabel"
            tick={{ fill: "#94a3b8", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#94a3b8", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
          />
          <Tooltip
            contentStyle={{
              background: "#0f172a",
              border: "1px solid #334155",
              borderRadius: 8,
              color: "#e2e8f0",
            }}
            labelStyle={{ color: "#94a3b8" }}
            cursor={{ fill: "#1e293b" }}
            formatter={(value) => [value, "Headcount"]}
            labelFormatter={(label) =>
              data.find((d) => shortLabel(d.region) === label)?.region ?? label
            }
          />
          <Bar dataKey="count" radius={[4, 4, 0, 0]}>
            {chartData.map((entry) => (
              <Cell key={entry.region} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

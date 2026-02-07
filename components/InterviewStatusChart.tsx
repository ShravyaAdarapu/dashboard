"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

const COLORS = ["#49de50", "#f75353", "#cac5fe"];

export default function InterviewStatusChart({
  distribution,
  total,
}: {
  distribution: { completed: number; inProgress: number; upcoming: number };
  total: number;
}) {
  const data = [
    { name: "Completed", value: distribution.completed, color: COLORS[0] },
    { name: "In progress", value: distribution.inProgress, color: COLORS[1] },
    { name: "Upcoming", value: distribution.upcoming, color: COLORS[2] },
  ].filter((d) => d.value > 0);

  if (data.length === 0) {
    data.push({ name: "No data", value: 1, color: "var(--color-dash-muted)" });
  }

  return (
    <div className="rounded-2xl border border-dash-border bg-gradient-to-b from-[#1A1C20] to-[#08090D] p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-dash-primary">
          Interview status
        </h3>
        <span className="text-xs text-dash-muted">Σ {total} total</span>
      </div>
      <div className="h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={70}
              paddingAngle={2}
              dataKey="value"
              nameKey="name"
            >
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={entry.color} stroke="transparent" />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "#1a1c20",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "0.5rem",
              }}
              formatter={(value: number, name: string) => [
                `${value} (${total ? Math.round((value / total) * 100) : 0}%)`,
                name,
              ]}
            />
            <Legend
              formatter={(value) => (
                <span className="text-dash-muted text-sm">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center">
        <div>
          <p className="text-lg font-semibold text-dash-success">
            {distribution.completed}
          </p>
          <p className="text-xs text-dash-muted">Completed</p>
        </div>
        <div>
          <p className="text-lg font-semibold text-dash-danger">
            {distribution.inProgress}
          </p>
          <p className="text-xs text-dash-muted">In progress</p>
        </div>
        <div>
          <p className="text-lg font-semibold text-dash-primary">
            {distribution.upcoming}
          </p>
          <p className="text-xs text-dash-muted">Upcoming</p>
        </div>
      </div>
    </div>
  );
}

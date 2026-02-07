"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const DEMO_DATA = [
  { day: "Mon", sessions: 4 },
  { day: "Tue", sessions: 6 },
  { day: "Wed", sessions: 5 },
  { day: "Thu", sessions: 8 },
  { day: "Fri", sessions: 7 },
];

export default function ActivityTrend() {
  return (
    <div className="rounded-2xl border border-dash-border bg-gradient-to-b from-[#1A1C20] to-[#08090D] p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-dash-primary">
          Interview activity
        </h3>
        <span className="text-xs text-dash-muted">Last 5 days</span>
      </div>
      <div className="h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={DEMO_DATA} margin={{ top: 5, right: 5, left: -10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
            <XAxis
              dataKey="day"
              stroke="var(--color-dash-muted)"
              fontSize={12}
              tickLine={false}
            />
            <YAxis
              stroke="var(--color-dash-muted)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1a1c20",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "0.5rem",
              }}
            />
            <Line
              type="monotone"
              dataKey="sessions"
              name="Sessions"
              stroke="var(--color-dash-primary)"
              strokeWidth={2}
              dot={{ fill: "var(--color-dash-primary)", r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-dash-muted">
        Practice sessions — connect Firebase + VAPI/Gemini for live metrics
      </p>
    </div>
  );
}

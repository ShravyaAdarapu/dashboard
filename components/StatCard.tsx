"use client";

import { LucideIcon } from "lucide-react";

const iconBgClasses: Record<string, string> = {
  green: "bg-dash-success/20 text-dash-success",
  blue: "bg-dash-accent-blue/20 text-dash-accent-blue",
  pink: "bg-dash-accent-pink/20 text-dash-accent-pink",
  purple: "bg-dash-primary/20 text-dash-primary",
};

export default function StatCard({
  title,
  value,
  subtitle,
  trend,
  icon: Icon,
  iconBg = "purple",
}: {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: { value: string; up: boolean };
  icon: LucideIcon;
  iconBg?: keyof typeof iconBgClasses;
}) {
  return (
    <div className="rounded-2xl border border-dash-border bg-gradient-to-b from-[#1A1C20] to-[#08090D] p-6 flex flex-col gap-3 min-h-[140px]">
      <div className="flex items-start justify-between">
        <div className={`rounded-xl p-2.5 ${iconBgClasses[iconBg]}`}>
          <Icon className="size-5" />
        </div>
        {trend && (
          <span
            className={`text-xs font-medium ${
              trend.up ? "text-dash-success" : "text-dash-danger"
            }`}
          >
            {trend.up ? "↑" : "↓"}
            {trend.value}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-dash-primary tabular-nums">
        {value}
      </p>
      <p className="text-sm text-dash-muted">{title}</p>
      {subtitle && (
        <p className="text-xs text-dash-muted/80">{subtitle}</p>
      )}
    </div>
  );
}

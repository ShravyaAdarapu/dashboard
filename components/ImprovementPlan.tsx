import { Target, CheckCircle2 } from "lucide-react";

const items = [
  "Practice 2–3 sessions per week",
  "Review feedback after each interview",
  "Focus on weak areas from last score",
];

export default function ImprovementPlan() {
  return (
    <div className="rounded-2xl border border-dash-border bg-gradient-to-b from-[#1A1C20] to-[#08090D] p-6 flex flex-col gap-4 h-full min-h-[200px]">
      <div className="flex items-center gap-2">
        <Target className="size-5 text-dash-primary" />
        <h3 className="text-lg font-semibold text-dash-primary">
          Improvement plan
        </h3>
      </div>
      <ul className="flex flex-col gap-2">
        {items.map((text, i) => (
          <li
            key={i}
            className="flex items-center gap-2 text-sm text-dash-muted"
          >
            <CheckCircle2 className="size-4 shrink-0 text-dash-success/80" />
            <span>{text}</span>
          </li>
        ))}
      </ul>
      <p className="text-xs text-dash-muted mt-auto">
        Tips to get the most from AI practice
      </p>
    </div>
  );
}

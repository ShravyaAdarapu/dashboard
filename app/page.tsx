"use client";

import StatCard from "@/components/StatCard";
import InterviewStatusChart from "@/components/InterviewStatusChart";
import ActivityTrend from "@/components/ActivityTrend";
import ImprovementPlan from "@/components/ImprovementPlan";
import QuickActions from "@/components/QuickActions";
import NotesSection from "@/components/NotesSection";
import { Mic, ClipboardList, CheckCircle2 } from "lucide-react";

export default function DashboardPage() {
  const stats = {
    totalMyInterviews: 0,
    completed: 0,
    inProgress: 0,
    distribution: { completed: 0, inProgress: 0, upcoming: 0 },
  };

  return (
    <div className="min-h-screen bg-dash-bg">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-dash-primary">
            Interview platform overview
          </h1>
          <p className="mt-1 text-dash-muted">
            Real-time AI voice agent interviews · Metrics & activity
          </p>
        </header>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-8">
          <StatCard
            title="My interviews"
            value={stats.totalMyInterviews}
            subtitle="Total practice sessions"
            icon={ClipboardList}
            iconBg="blue"
          />
          <StatCard
            title="Completed"
            value={stats.completed}
            subtitle="With feedback"
            icon={CheckCircle2}
            iconBg="green"
          />
          <StatCard
            title="In progress"
            value={stats.inProgress}
            subtitle="No feedback yet"
            icon={Mic}
            iconBg="pink"
          />
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3 mb-8">
          <div className="lg:col-span-2">
            <ActivityTrend />
          </div>
          <div className="lg:col-span-1">
            <ImprovementPlan />
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3 mb-8">
          <div className="lg:col-span-2">
            <InterviewStatusChart
              distribution={stats.distribution}
              total={
                stats.distribution.completed +
                stats.distribution.inProgress +
                stats.distribution.upcoming
              }
            />
          </div>
          <QuickActions />
        </section>

        <section className="mb-8">
          <NotesSection />
        </section>
      </div>
    </div>
  );
}

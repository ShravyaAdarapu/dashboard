import Link from "next/link";
import { Mic, Home, User } from "lucide-react";

export default function QuickActions() {
  return (
    <div className="rounded-2xl border border-dash-border bg-gradient-to-b from-[#1A1C20] to-[#08090D] p-6 flex flex-col gap-4">
      <h3 className="text-lg font-semibold text-dash-primary">Quick actions</h3>
      <div className="flex flex-col gap-2">
        <Link
          href="#"
          className="flex items-center gap-2 rounded-full bg-dash-primary px-5 py-2.5 font-bold text-[#020408] hover:opacity-90 transition-opacity"
        >
          <Mic className="size-4" />
          Start new interview
        </Link>
        <Link
          href="#"
          className="flex items-center gap-2 rounded-full border border-dash-border bg-[#27282f] px-5 py-2.5 font-medium text-dash-primary hover:bg-[#242633] transition-colors"
        >
          <Home className="size-4" />
          Home
        </Link>
        <Link
          href="#"
          className="flex items-center gap-2 rounded-full border border-dash-border bg-[#27282f] px-5 py-2.5 font-medium text-dash-primary hover:bg-[#242633] transition-colors"
        >
          <User className="size-4" />
          Profile
        </Link>
      </div>
      <p className="text-xs text-dash-muted">
        AI voice agent (VAPI) · Feedback (Gemini)
      </p>
    </div>
  );
}

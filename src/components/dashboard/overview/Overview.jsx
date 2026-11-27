
"use client";

import {
  GraduationCap,
  FileCheck,
  Trophy,
  Target,
} from "lucide-react";

import { useAuth } from "@/context/AuthContext";
import WelcomeBanner from "./WelcomeBanner";
import StatCard from "./StatCard";
import ApplicationProgress from "./ApplicationProgress";
import RecommendedScholarships from "./RecommendedScholarships";
import UpcomingDeadlines from "./UpcomingDeadlines";

const stats = [
  {
    title: "Matched Scholarships",
    value: "12",
    subtitle: "Based on your profile",
    icon: GraduationCap,
  },
  {
    title: "Applications",
    value: "03",
    subtitle: "1 submitted, 2 in progress",
    icon: FileCheck,
    iconBg: "bg-[#eaf5ed]",
    iconColor: "text-[#278653]",
  },
  {
    title: "Your Win Score",
    value: "86/100",
    subtitle: "Strong scholarship potential",
    icon: Trophy,
    iconBg: "bg-[#f1edff]",
    iconColor: "text-[#7655bd]",
  },
  {
    title: "Eligibility Rate",
    value: "78%",
    subtitle: "Across checked opportunities",
    icon: Target,
    iconBg: "bg-[#eaf2ff]",
    iconColor: "text-[#4479bd]",
  },
];

export default function Overview({ user }) {
  const { user: authUser } = useAuth();
  const displayName = authUser?.full_name || user?.name || "Student";

  return (
    <div className="mx-auto max-w-[1500px] space-y-7">
      <WelcomeBanner name={displayName} />

      <section>
        <div className="mb-4">
          <h2 className="font-heading text-lg font-bold text-[#152728]">
            Your Scholarship Overview
          </h2>
          <p className="mt-1 text-sm text-[#697a79]">
            Track your progress and scholarship opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <ApplicationProgress />
        <UpcomingDeadlines />
      </section>

      <section>
        <RecommendedScholarships />
      </section>
    </div>
  );
}

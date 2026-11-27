
import Link from "next/link";
import {
  Lightbulb,
  Sparkles,
  ArrowRight,
  GraduationCap,
  CalendarCheck,
} from "lucide-react";

export default function RoadmapTips({ nextMilestone }) {
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#eadcae] bg-[#fffaf0] p-5">
        <div className="flex items-center gap-2 text-[#a47a13]">
          <Lightbulb size={19} />
          <h3 className="text-sm font-bold">Roadmap Tip</h3>
        </div>

        <p className="mt-3 text-xs leading-6 text-[#786a48]">
          Complete your profile and keep your documents updated before
          exploring scholarships. This helps you identify opportunities
          that fit your circumstances.
        </p>
      </div>

      <div className="rounded-2xl border border-[#e6eae7] bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2">
          <CalendarCheck size={19} className="text-[#a47a13]" />
          <h3 className="font-heading text-sm font-bold text-[#152728]">
            Your Next Milestone
          </h3>
        </div>

        {nextMilestone ? (
          <>
            <p className="mt-4 text-base font-bold text-[#152728]">
              {nextMilestone.title}
            </p>

            <p className="mt-2 text-xs leading-5 text-[#697a79]">
              {nextMilestone.description}
            </p>

            <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#a47a13]">
              <Sparkles size={15} />
              Continue your journey
            </div>
          </>
        ) : (
          <p className="mt-4 text-sm font-semibold text-[#278653]">
            All milestones completed. Great work!
          </p>
        )}
      </div>

      <div className="rounded-2xl bg-[#152728] p-5 text-white">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ffca43] text-[#152728]">
          <GraduationCap size={21} />
        </div>

        <h3 className="mt-4 font-heading text-base font-bold">
          Stay Focused on Your Goal
        </h3>

        <p className="mt-2 text-xs leading-5 text-white/60">
          Explore scholarships that match your profile and take the next
          step towards your academic goals.
        </p>

        <Link
          href="/dashboard/scholarships"
          className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#ffca43] hover:underline"
        >
          Explore Scholarships
          <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}

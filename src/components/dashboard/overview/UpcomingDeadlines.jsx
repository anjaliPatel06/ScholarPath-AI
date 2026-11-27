
import { CalendarDays, Clock3 } from "lucide-react";
import Link from "next/link";

const deadlines = [
  {
    name: "National Scholarship Scheme",
    date: "15 December 2026",
    days: "19 days left",
  },
  {
    name: "Post Matric Scholarship",
    date: "22 December 2026",
    days: "26 days left",
  },
  {
    name: "Foundation Excellence Award",
    date: "05 January 2027",
    days: "40 days left",
  },
];

export default function UpcomingDeadlines() {
  return (
    <div className="rounded-2xl border border-[#e6eae7] bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-heading text-base font-bold text-[#152728]">
            Upcoming Deadlines
          </h3>
          <p className="mt-1 text-xs text-[#697a79]">
            Never miss an opportunity
          </p>
        </div>
        <div className="rounded-xl bg-[#fff5d9] p-2.5 text-[#b88713]">
          <CalendarDays size={20} />
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {deadlines.map((item) => (
          <div
            key={item.name}
            className="flex items-start gap-3 border-b border-[#e6eae7] pb-4 last:border-0 last:pb-0"
          >
            <div className="mt-1 rounded-lg bg-[#f3f5f2] p-2 text-[#697a79]">
              <Clock3 size={17} />
            </div>

            <div className="min-w-0 flex-1">
              <h4 className="text-sm font-semibold text-[#152728]">
                {item.name}
              </h4>
              <p className="mt-1 text-xs text-[#697a79]">{item.date}</p>
            </div>

            <span className="shrink-0 rounded-full bg-[#fff5d9] px-2 py-1 text-[10px] font-semibold text-[#9a6b00]">
              {item.days}
            </span>
          </div>
        ))}
      </div>

      <Link
        href="/dashboard/scholarships"
        className="mt-5 block text-center text-sm font-semibold text-[#152728] hover:text-[#b88713]"
      >
        View all deadlines →
      </Link>
    </div>
  );
}


import { useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Bookmark,
  Building2,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  Landmark,
  HeartHandshake,
  Laptop,
  Trophy,
} from "lucide-react";

const categoryStyles = {
  Government: "bg-[#eaf2ff] text-[#426fa8]",
  Private: "bg-[#f1edff] text-[#7655bd]",
  NGO: "bg-[#eaf5ed] text-[#278653]",
  CSR: "bg-[#fff5d9] text-[#a47a13]",
};

const categoryIcons = {
  Government: Landmark,
  Private: Building2,
  NGO: HeartHandshake,
  CSR: Laptop,
};

const emptySubscribe = () => () => {};
const getServerToday = () => null;
const getClientToday = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today.getTime();
};

function getDaysLeft(date, todayMs) {
  if (todayMs === null) return null;
  const deadline = new Date(`${date}T00:00:00`);
  const diff = Math.ceil((deadline.getTime() - todayMs) / (1000 * 60 * 60 * 24));

  return diff;
}

export default function ScholarshipCard({
  scholarship,
  saved,
  onToggleSave,
}) {
  const CategoryIcon =
    categoryIcons[scholarship.category] || GraduationCap;

  const todayMs = useSyncExternalStore(
    emptySubscribe,
    getClientToday,
    getServerToday
  );
  const daysLeft = getDaysLeft(scholarship.deadline, todayMs);

const [year, month, day] = scholarship.deadline
  .split("-")
  .map(Number);

const deadlineLabel = new Date(
  Date.UTC(year, month - 1, day)
).toLocaleDateString("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-[#e6eae7] bg-white p-5 shadow-[0_3px_16px_rgba(21,39,40,0.035)] transition duration-300 hover:-translate-y-1 hover:border-[#e6cf8c] hover:shadow-[0_12px_30px_rgba(21,39,40,0.08)] sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f2f5f2] text-[#152728] transition group-hover:bg-[#fff5d9] group-hover:text-[#a47a13]">
            <CategoryIcon size={23} strokeWidth={1.8} />
          </div>

          <div>
            <span
              className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold ${categoryStyles[scholarship.category]}`}
            >
              {scholarship.category}
            </span>
            <p className="mt-1 text-[11px] text-[#8a9995]">
              {scholarship.provider}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onToggleSave(scholarship.id)}
          aria-label={saved ? "Remove bookmark" : "Save scholarship"}
          className={`rounded-xl border p-2.5 transition ${
            saved
              ? "border-[#ffca43] bg-[#fff5d9] text-[#9a6b00]"
              : "border-[#e6eae7] text-[#84928e] hover:border-[#ffca43] hover:text-[#9a6b00]"
          }`}
        >
          <Bookmark size={17} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="mt-5">
        <h3 className="font-heading text-base font-bold leading-6 text-[#152728]">
          {scholarship.name}
        </h3>

        <p className="mt-2 min-h-[42px] text-xs leading-5 text-[#697a79]">
          {scholarship.description}
        </p>
      </div>

      <div className="mt-5 rounded-xl bg-[#f8f9f6] p-4">
        <p className="text-[11px] font-medium text-[#697a79]">
          Scholarship Amount
        </p>
        <div className="mt-1 flex items-center justify-between gap-2">
          <p className="text-xl font-bold text-[#152728]">
            {scholarship.amount}
          </p>

          <div className="flex items-center gap-1.5 rounded-lg bg-[#eaf5ed] px-2.5 py-1.5 text-[#278653]">
            <Trophy size={13} />
            <span className="text-xs font-bold">
              {scholarship.match}% Match
            </span>
          </div>
        </div>

        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#e5eae5]">
          <div
            className="h-full rounded-full bg-[#d6ad39]"
            style={{ width: `${scholarship.match}%` }}
          />
        </div>
      </div>

      <div className="mt-4 space-y-3">
        <div className="flex items-center gap-2 text-xs text-[#697a79]">
          <GraduationCap size={16} className="text-[#899893]" />
          {scholarship.level}
        </div>

        <div className="flex items-center gap-2 text-xs text-[#697a79]">
          <CalendarDays size={16} className="text-[#899893]" />
          Deadline: {deadlineLabel}
          {daysLeft !== null && daysLeft >= 0 && (
            <span className="ml-auto font-semibold text-[#a47a13]">
              {daysLeft === 0 ? "Today" : `${daysLeft} days left`}
            </span>
          )}
          {daysLeft !== null && daysLeft < 0 && (
            <span className="ml-auto font-semibold text-red-500">
              Closed
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {scholarship.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-[#e6eae7] px-2.5 py-1 text-[10px] font-medium text-[#697a79]"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-5">
        <Link
          href="/dashboard/eligibility"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#152728] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#203c3d]"
        >
          Check Eligibility
          <ArrowUpRight size={15} />
        </Link>
      </div>
    </article>
  );
}

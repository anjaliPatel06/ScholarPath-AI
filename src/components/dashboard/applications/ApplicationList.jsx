import {
  CalendarDays,
  Building2,
  ArrowUpRight,
  FileText,
  CircleCheck,
  Clock3,
  XCircle,
  Landmark,
  GraduationCap,
  HeartHandshake,
} from "lucide-react";

const statusStyles = {
  Submitted: {
    className: "bg-blue-50 text-blue-700 border-blue-100",
    icon: FileText,
  },
  "Under Review": {
    className: "bg-amber-50 text-amber-700 border-amber-100",
    icon: Clock3,
  },
  Approved: {
    className: "bg-emerald-50 text-emerald-700 border-emerald-100",
    icon: CircleCheck,
  },
  Rejected: {
    className: "bg-rose-50 text-rose-700 border-rose-100",
    icon: XCircle,
  },
};

const categoryIcons = {
  Government: Landmark,
  Private: GraduationCap,
  NGO: HeartHandshake,
};

function ApplicationCard({ application }) {
  const status = statusStyles[application.status];
  const StatusIcon = status.icon;
  const CategoryIcon = categoryIcons[application.category] || Building2;

  return (
    <article className="group rounded-2xl border border-[#e6eae7] bg-white p-5 transition-all duration-300 hover:border-[#ffca43]/70 hover:shadow-xl hover:shadow-[#152728]/[0.05] sm:p-6">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
        <div className="flex min-w-0 gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#152728] text-[#ffca43]">
            <CategoryIcon size={23} />
          </div>

          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8b9997]">
                {application.id}
              </span>
              <span className="rounded-md bg-[#f4f6f4] px-2 py-1 text-[10px] font-semibold text-[#697a79]">
                {application.category}
              </span>
            </div>

            <h3 className="font-heading text-base font-bold text-[#152728] transition group-hover:text-[#263f3d] sm:text-lg">
              {application.name}
            </h3>

            <p className="mt-1 flex items-center gap-1.5 text-sm text-[#697a79]">
              <Building2 size={14} />
              {application.provider}
            </p>
          </div>
        </div>

        <span
          className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${status.className}`}
        >
          <StatusIcon size={14} />
          {application.status}
        </span>
      </div>

      <div className="my-5 grid grid-cols-2 gap-4 rounded-xl bg-[#f7f8f6] p-4 sm:grid-cols-3">
        <div>
          <p className="text-xs text-[#8b9997]">Scholarship Amount</p>
          <p className="mt-1 font-heading text-base font-bold text-[#152728]">
            {application.amount}
          </p>
        </div>

        <div>
          <p className="text-xs text-[#8b9997]">Applied On</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#152728]">
            <CalendarDays size={14} className="text-[#697a79]" />
            {application.appliedOn}
          </p>
        </div>

        <div className="col-span-2 sm:col-span-1">
          <p className="text-xs text-[#8b9997]">Application Deadline</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#152728]">
            <CalendarDays size={14} className="text-[#697a79]" />
            {application.deadline}
          </p>
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-medium text-[#697a79]">
            Application progress
          </span>
          <span className="text-xs font-bold text-[#152728]">
            {application.progress}%
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-[#edf0ed]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#152728] to-[#ffca43] transition-all duration-500"
            style={{ width: `${application.progress}%` }}
          />
        </div>
      </div>

      <div className="mt-5 flex justify-end border-t border-[#edf0ed] pt-4">
        <button
          type="button"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#152728] transition hover:text-[#a47b0c]"
        >
          View application
          <ArrowUpRight size={16} />
        </button>
      </div>
    </article>
  );
}

export default function ApplicationList({ applications }) {
  if (applications.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#d9e0dc] bg-white px-5 py-14 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f1f4f1] text-[#152728]">
          <FileText size={25} />
        </div>
        <h3 className="mt-4 font-heading text-lg font-bold text-[#152728]">
          No applications found
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#697a79]">
          We couldn't find any applications matching your search or selected
          filter.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4">
      {applications.map((application) => (
        <ApplicationCard key={application.id} application={application} />
      ))}
    </div>
  );
}
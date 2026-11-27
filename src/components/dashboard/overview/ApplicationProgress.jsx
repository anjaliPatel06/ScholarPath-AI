
import { ArrowRight, CheckCircle2, Clock3, FileText } from "lucide-react";
import Link from "next/link";

const stages = [
  { label: "Profile completed", status: "completed" },
  { label: "Documents uploaded", status: "completed" },
  { label: "Scholarship selected", status: "current" },
  { label: "Application submitted", status: "pending" },
];

export default function ApplicationProgress() {
  return (
    <div className="rounded-2xl border border-[#e6eae7] bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="font-heading text-base font-bold text-[#152728]">
            Your Application Journey
          </h3>
          <p className="mt-1 text-xs text-[#697a79]">
            Keep moving towards your scholarship goal
          </p>
        </div>
        <div className="rounded-xl bg-[#fff5d9] p-2.5 text-[#b88713]">
          <FileText size={20} />
        </div>
      </div>

      <div className="mt-6 space-y-5">
        {stages.map((stage, index) => (
          <div key={stage.label} className="flex items-center gap-3">
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                stage.status === "completed"
                  ? "bg-[#e7f5ed] text-[#278653]"
                  : stage.status === "current"
                  ? "bg-[#fff4d4] text-[#b88713]"
                  : "bg-[#f0f2f0] text-[#9aa5a2]"
              }`}
            >
              {stage.status === "completed" ? (
                <CheckCircle2 size={17} />
              ) : stage.status === "current" ? (
                <Clock3 size={17} />
              ) : (
                <span className="text-xs font-semibold">{index + 1}</span>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[#152728]">
                {stage.label}
              </p>
              <p className="mt-0.5 text-xs text-[#697a79]">
                {stage.status === "completed"
                  ? "Completed"
                  : stage.status === "current"
                  ? "Your next step"
                  : "Pending"}
              </p>
            </div>

            {stage.status === "current" && (
              <span className="rounded-full bg-[#fff5d9] px-2.5 py-1 text-[10px] font-semibold text-[#9a6b00]">
                IN PROGRESS
              </span>
            )}
          </div>
        ))}
      </div>

      <Link
        href="/dashboard/applications"
        className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-[#e6eae7] py-3 text-sm font-semibold text-[#152728] transition hover:border-[#ffca43] hover:bg-[#fffaf0]"
      >
        View Application Details <ArrowRight size={15} />
      </Link>
    </div>
  );
}

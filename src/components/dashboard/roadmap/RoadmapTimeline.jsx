
"use client";

import {
  UserRound,
  FolderOpen,
  Search,
  ClipboardCheck,
  Send,
  Check,
  LockKeyhole,
} from "lucide-react";

const milestoneIcons = [
  UserRound,
  FolderOpen,
  Search,
  ClipboardCheck,
  Send,
];

export default function RoadmapTimeline({ milestones }) {
  return (
    <section className="rounded-2xl border border-[#e6eae7] bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-7">
        <h3 className="font-heading text-base font-bold text-[#152728]">
          Your Journey Timeline
        </h3>
        <p className="mt-1 text-xs text-[#697a79]">
          Follow each milestone to complete your scholarship journey.
        </p>
      </div>

      <div className="space-y-0">
        {milestones.map((milestone, index) => {
          const Icon = milestoneIcons[index];
          const completedCount = milestone.tasks.filter(
            (task) => task.completed
          ).length;

          const isComplete =
            completedCount === milestone.tasks.length;

          const isCurrent =
            !isComplete &&
            (index === 0 ||
              milestones
                .slice(0, index)
                .every((item) =>
                  item.tasks.every((task) => task.completed)
                ));

          const isLocked = !isComplete && !isCurrent;

          return (
            <div key={milestone.id} className="relative flex gap-4 pb-7 last:pb-0">
              {index !== milestones.length - 1 && (
                <div
                  className={`absolute left-[19px] top-10 h-full w-px ${
                    isComplete ? "bg-[#d6ad39]" : "bg-[#e6eae7]"
                  }`}
                />
              )}

              <div
                className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  isComplete
                    ? "bg-[#eaf5ed] text-[#278653]"
                    : isCurrent
                    ? "bg-[#ffca43] text-[#152728] shadow-md shadow-[#ffca43]/20"
                    : "bg-[#f1f3f0] text-[#9ba7a3]"
                }`}
              >
                {isComplete ? (
                  <Check size={19} strokeWidth={2.5} />
                ) : isLocked ? (
                  <LockKeyhole size={18} />
                ) : (
                  <Icon size={19} />
                )}
              </div>

              <div className="min-w-0 flex-1 border-b border-[#e6eae7] pb-6 last:border-0 last:pb-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#a47a13]">
                      Phase 0{index + 1}
                    </span>

                    <h4 className="mt-1 text-sm font-bold text-[#152728]">
                      {milestone.title}
                    </h4>
                  </div>

                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                      isComplete
                        ? "bg-[#eaf5ed] text-[#278653]"
                        : isCurrent
                        ? "bg-[#fff5d9] text-[#9a761d]"
                        : "bg-[#f1f3f0] text-[#8a9995]"
                    }`}
                  >
                    {isComplete
                      ? "Completed"
                      : isCurrent
                      ? "Current Step"
                      : "Upcoming"}
                  </span>
                </div>

                <p className="mt-1 text-xs text-[#697a79]">
                  {milestone.description}
                </p>

                <div className="mt-3 flex items-center gap-2">
                  <div className="h-1.5 max-w-32 flex-1 overflow-hidden rounded-full bg-[#edf0eb]">
                    <div
                      className="h-full rounded-full bg-[#d6ad39]"
                      style={{
                        width: `${
                          (completedCount / milestone.tasks.length) * 100
                        }%`,
                      }}
                    />
                  </div>

                  <span className="text-[10px] font-medium text-[#697a79]">
                    {completedCount}/{milestone.tasks.length} tasks
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

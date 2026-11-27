
"use client";

import { CheckCircle2, Circle, ListChecks } from "lucide-react";

export default function RoadmapTaskList({
  milestones,
  onToggleTask,
}) {
  const currentMilestone = milestones.find((milestone) =>
    milestone.tasks.some((task) => !task.completed)
  );

  return (
    <section className="rounded-2xl border border-[#e6eae7] bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="font-heading text-base font-bold text-[#152728]">
            Your Action Checklist
          </h3>
          <p className="mt-1 text-xs text-[#697a79]">
            Mark tasks complete as you progress.
          </p>
        </div>

        <div className="rounded-xl bg-[#fff5d9] p-2.5 text-[#a47a13]">
          <ListChecks size={20} />
        </div>
      </div>

      <div className="mt-6 space-y-5">
        {milestones.map((milestone, index) => {
          const completed = milestone.tasks.filter(
            (task) => task.completed
          ).length;

          const isCurrent = currentMilestone?.id === milestone.id;

          return (
            <div
              key={milestone.id}
              className={`rounded-xl border p-4 ${
                isCurrent
                  ? "border-[#e6cf8c] bg-[#fffdf8]"
                  : "border-[#e6eae7] bg-white"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#a47a13]">
                    Phase 0{index + 1}
                  </span>
                  <h4 className="mt-1 text-sm font-bold text-[#152728]">
                    {milestone.title}
                  </h4>
                </div>

                <span className="text-[11px] font-semibold text-[#697a79]">
                  {completed}/{milestone.tasks.length} done
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {milestone.tasks.map((task) => (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => onToggleTask(task.id)}
                    className="flex w-full items-start gap-3 rounded-lg p-1 text-left transition hover:bg-[#f7f8f6]"
                  >
                    {task.completed ? (
                      <CheckCircle2
                        size={19}
                        className="mt-0.5 shrink-0 text-[#278653]"
                      />
                    ) : (
                      <Circle
                        size={19}
                        className="mt-0.5 shrink-0 text-[#a0aaa6]"
                      />
                    )}

                    <span
                      className={`text-xs leading-5 ${
                        task.completed
                          ? "text-[#8a9995] line-through"
                          : "font-medium text-[#435653]"
                      }`}
                    >
                      {task.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

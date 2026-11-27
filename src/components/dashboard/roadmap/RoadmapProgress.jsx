
import {
  Target,
  CheckCircle2,
  ListTodo,
  TrendingUp,
} from "lucide-react";

export default function RoadmapProgress({ milestones }) {
  const allTasks = milestones.flatMap((item) => item.tasks);
  const total = allTasks.length;
  const completed = allTasks.filter((task) => task.completed).length;
  const progress = total ? Math.round((completed / total) * 100) : 0;

  const stats = [
    {
      label: "Total Tasks",
      value: total,
      icon: ListTodo,
      bg: "bg-[#fff5d9]",
      color: "text-[#a47a13]",
    },
    {
      label: "Completed",
      value: completed,
      icon: CheckCircle2,
      bg: "bg-[#eaf5ed]",
      color: "text-[#278653]",
    },
    {
      label: "Remaining",
      value: total - completed,
      icon: Target,
      bg: "bg-[#f1edff]",
      color: "text-[#7655bd]",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-[1.3fr_1fr]">
      <div className="rounded-2xl border border-[#e6eae7] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="font-heading text-base font-bold text-[#152728]">
              Overall Journey Progress
            </h3>
            <p className="mt-1 text-xs text-[#697a79]">
              Keep completing your milestones
            </p>
          </div>

          <div className="rounded-xl bg-[#fff5d9] p-2.5 text-[#a47a13]">
            <TrendingUp size={20} />
          </div>
        </div>

        <div className="mt-7 flex items-end justify-between">
          <div>
            <span className="font-heading text-4xl font-bold text-[#152728]">
              {progress}%
            </span>
            <p className="mt-1 text-xs text-[#697a79]">
              Journey completed
            </p>
          </div>

          <span className="rounded-full bg-[#eaf5ed] px-3 py-1.5 text-xs font-bold text-[#278653]">
            {completed} of {total} tasks
          </span>
        </div>

        <div className="mt-5 h-3 overflow-hidden rounded-full bg-[#edf0eb]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#c79b2b] to-[#ffca43] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-3 text-xs text-[#697a79]">
          {progress === 100
            ? "Amazing! You have completed all roadmap tasks."
            : "Every completed task brings you one step closer to your goal."}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="flex flex-col justify-between rounded-2xl border border-[#e6eae7] bg-white p-3 shadow-sm sm:p-4"
            >
              <div className={`w-fit rounded-xl p-2 ${item.bg} ${item.color}`}>
                <Icon size={19} />
              </div>

              <div className="mt-5">
                <p className="text-2xl font-bold text-[#152728]">
                  {item.value}
                </p>
                <p className="mt-1 text-[10px] leading-4 text-[#697a79] sm:text-xs">
                  {item.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

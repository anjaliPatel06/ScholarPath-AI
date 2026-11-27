import { TrendingUp, CalendarDays } from "lucide-react";

export default function ApplicationAnalytics({ data }) {
  const maxValue = Math.max(...data.map((item) => item.applications));

  const total = data.reduce(
    (sum, item) => sum + item.applications,
    0
  );

  return (
    <section className="rounded-2xl border border-[#e6eae7] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-heading text-lg font-bold text-[#152728]">
            Application Activity
          </h2>
          <p className="mt-1 text-xs text-[#8b9997]">
            Monthly scholarship application overview
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-[#f7f8f6] px-3 py-2 text-xs font-medium text-[#697a79]">
          <CalendarDays size={14} />
          Last 6 months
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs text-[#8b9997]">Total applications</p>
          <h3 className="mt-1 font-heading text-3xl font-bold text-[#152728]">
            {total.toLocaleString("en-IN")}
          </h3>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
          <TrendingUp size={14} />
          Application trends
        </span>
      </div>

      <div className="mt-7 flex h-48 items-end justify-between gap-3 border-b border-[#e6eae7] px-1 sm:gap-5">
        {data.map((item) => {
          const height = (item.applications / maxValue) * 100;

          return (
            <div
              key={item.month}
              className="flex h-full flex-1 flex-col items-center justify-end gap-2"
            >
              <span className="text-[10px] font-semibold text-[#697a79] sm:text-xs">
                {item.applications}
              </span>

              <div className="flex h-[78%] w-full items-end justify-center">
                <div
                  className={`w-full max-w-12 rounded-t-lg transition-all duration-500 ${
                    item.applications === maxValue
                      ? "bg-gradient-to-t from-[#152728] to-[#ffca43]"
                      : "bg-[#dce5df] hover:bg-[#b9c9bf]"
                  }`}
                  style={{ height: `${height}%` }}
                />
              </div>

              <span className="pb-2 text-[11px] font-medium text-[#8b9997]">
                {item.month}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
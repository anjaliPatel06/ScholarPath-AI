import Link from "next/link";
import {
  ArrowLeft,
  Download,
  GraduationCap,
  Layers,
  Plus,
  ShieldCheck,
  Clock3,
} from "lucide-react";

const barColors = {
  Government: "bg-[#355f96]",
  CSR: "bg-[#ffca43]",
  Private: "bg-[#7655bd]",
  NGO: "bg-[#278653]",
};

export default function AdminScholarshipsHeader({
  scholarships,
  activeCategory,
  onSelectCategory,
  onAddClick,
  onExportClick,
}) {
  const total = scholarships.length;
  const activeCount = scholarships.filter((s) => s.status === "Active").length;
  const closingSoon = scholarships.filter(
    (s) => s.status === "Closing Soon"
  ).length;
  const totalApplicants = scholarships.reduce(
    (sum, s) => sum + (Number(s.applicants) || 0),
    0
  );

  const breakdown = ["Government", "CSR", "Private", "NGO"].map((cat) => {
    const count = scholarships.filter((s) => s.category === cat).length;
    return {
      cat,
      count,
      pct: total > 0 ? Math.round((count / total) * 100) : 0,
    };
  });

  return (
    <section className="space-y-4">
      {/* Compact Command Strip */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl bg-[#152728] p-5 text-white shadow-lg shadow-[#152728]/10 sm:flex-row sm:items-center sm:px-7">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Link
              href="/dashboard/admin"
              className="inline-flex items-center gap-1 text-white/70 transition hover:text-[#ffca43]"
            >
              <ArrowLeft size={13} />
              Overview
            </Link>
            <span className="text-white/30">/</span>
            <span className="font-semibold text-[#ffca43]">
              Scholarship Catalog
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-[26px]">
              Scholarships Management
            </h1>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#ffca43]">
              <ShieldCheck size={13} />
              {activeCount} / {total} Live
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onExportClick}
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-white transition hover:border-[#ffca43]/60 hover:bg-white/10"
          >
            <Download size={15} />
            Export CSV
          </button>

          <button
            type="button"
            onClick={onAddClick}
            className="inline-flex items-center gap-2 rounded-xl bg-[#ffca43] px-4 py-2.5 text-xs font-bold text-[#152728] transition hover:bg-[#ffd66c]"
          >
            <Plus size={16} />
            Add Scholarship
          </button>
        </div>
      </div>

      {/* Category Mix Bar + Inline Quick Metrics */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.5fr_1fr]">
        <div className="rounded-2xl border border-[#e6eae7] bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers size={16} className="text-[#a47a13]" />
              <h2 className="font-heading text-sm font-bold text-[#152728]">
                Catalog Distribution by Source
              </h2>
            </div>
            <span className="text-[11px] text-[#8b9997]">
              Click any source to filter
            </span>
          </div>

          {/* Segmented Bar */}
          <div className="mt-3.5 flex h-3 w-full overflow-hidden rounded-full bg-[#f2f5f2]">
            {breakdown.map((item) =>
              item.count > 0 ? (
                <button
                  key={item.cat}
                  type="button"
                  onClick={() =>
                    onSelectCategory(
                      activeCategory === item.cat ? "All" : item.cat
                    )
                  }
                  title={`${item.cat}: ${item.count} (${item.pct}%)`}
                  style={{ width: `${item.pct}%` }}
                  className={`h-full transition-opacity hover:opacity-80 ${
                    barColors[item.cat]
                  } ${
                    activeCategory !== "All" && activeCategory !== item.cat
                      ? "opacity-35"
                      : ""
                  }`}
                />
              ) : null
            )}
          </div>

          <div className="mt-3.5 flex flex-wrap gap-3">
            {breakdown.map((item) => (
              <button
                key={item.cat}
                type="button"
                onClick={() =>
                  onSelectCategory(
                    activeCategory === item.cat ? "All" : item.cat
                  )
                }
                className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs transition ${
                  activeCategory === item.cat
                    ? "border-[#152728] bg-[#152728] font-bold text-white"
                    : "border-[#e6eae7] bg-[#fafcfb] font-medium text-[#435451] hover:border-[#ffca43]"
                }`}
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full ${barColors[item.cat]}`}
                />
                <span>{item.cat}</span>
                <span className="font-bold">{item.count}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col justify-between rounded-2xl border border-[#e6eae7] bg-white p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#697a79]">
                Closing Soon
              </span>
              <span className="rounded-lg bg-[#fff5d9] p-1.5 text-[#a47a13]">
                <Clock3 size={15} />
              </span>
            </div>
            <div className="mt-3">
              <p className="font-heading text-2xl font-bold text-[#152728]">
                {closingSoon}
              </p>
              <p className="mt-0.5 text-[11px] text-[#8b9997]">
                Programs near deadline
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#e6eae7] bg-white p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#697a79]">
                Total Applicants
              </span>
              <span className="rounded-lg bg-[#eaf5ed] p-1.5 text-[#278653]">
                <GraduationCap size={15} />
              </span>
            </div>
            <div className="mt-3">
              <p className="font-heading text-2xl font-bold text-[#152728]">
                {totalApplicants.toLocaleString("en-IN")}
              </p>
              <p className="mt-0.5 text-[11px] text-[#8b9997]">
                Across active listings
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

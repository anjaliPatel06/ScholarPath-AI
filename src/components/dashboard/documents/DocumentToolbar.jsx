import { Search, SlidersHorizontal } from "lucide-react";

export default function DocumentToolbar({
  search,
  setSearch,
  activeStatus,
  setActiveStatus,
}) {
  const statuses = ["All", "Verified", "Under Review", "Missing"];

  return (
    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
      <div>
        <h2 className="font-heading text-xl font-bold text-[#152728]">
          Your Documents
        </h2>
        <p className="mt-1 text-sm text-[#697a79]">
          Manage your uploaded documents and verification status.
        </p>
      </div>

      <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
        <div className="relative w-full sm:max-w-xs">
          <Search
            size={17}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8b9997]"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search documents..."
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-white pl-11 pr-4 text-sm text-[#152728] outline-none transition focus:border-[#152728]/40 focus:ring-4 focus:ring-[#152728]/5"
          />
        </div>

        <div className="flex items-center gap-2">
          <SlidersHorizontal size={16} className="shrink-0 text-[#697a79]" />

          <select
            value={activeStatus}
            onChange={(e) => setActiveStatus(e.target.value)}
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-white px-3 text-sm font-medium text-[#152728] outline-none focus:border-[#152728]/40 sm:w-40"
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status === "All" ? "All Statuses" : status}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
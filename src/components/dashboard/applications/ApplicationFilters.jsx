import { Search, SlidersHorizontal } from "lucide-react";

export default function ApplicationFilters({
  search,
  setSearch,
  activeFilter,
  setActiveFilter,
}) {
  const filters = ["All", "Submitted", "Under Review", "Approved", "Rejected"];

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <h2 className="font-heading text-xl font-bold text-[#152728]">
            Your Applications
          </h2>
          <p className="mt-1 text-sm text-[#697a79]">
            Track and manage all your scholarship applications.
          </p>
        </div>

        <div className="relative w-full lg:max-w-xs">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8b9997]"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search applications..."
            className="h-12 w-full rounded-xl border border-[#e6eae7] bg-white pl-11 pr-4 text-sm text-[#152728] outline-none transition focus:border-[#152728]/40 focus:ring-4 focus:ring-[#152728]/5"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="mr-1 flex items-center gap-2 text-sm text-[#697a79]">
          <SlidersHorizontal size={16} />
          Filter:
        </div>

        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
              activeFilter === filter
                ? "bg-[#152728] text-white shadow-md shadow-[#152728]/15"
                : "border border-[#e6eae7] bg-white text-[#697a79] hover:border-[#152728]/30 hover:text-[#152728]"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>
    </div>
  );
}
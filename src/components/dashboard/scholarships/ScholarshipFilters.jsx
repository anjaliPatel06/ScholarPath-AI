
"use client";

import { Search, SlidersHorizontal } from "lucide-react";

const categories = [
  "All",
  "Government",
  "Private",
  "NGO",
  "CSR",
];

export default function ScholarshipFilters({
  search,
  setSearch,
  category,
  setCategory,
  sort,
  setSort,
}) {
  return (
    <section className="rounded-2xl border border-[#e6eae7] bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="relative w-full xl:max-w-md">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8a9995]"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search scholarships or providers..."
            className="w-full rounded-xl border border-[#e6eae7] bg-[#fafbf9] py-3 pl-11 pr-4 text-sm text-[#152728] outline-none transition placeholder:text-[#9ba7a3] focus:border-[#d6ad39] focus:ring-2 focus:ring-[#ffca43]/15"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-medium text-[#697a79]">
            Category:
          </span>

          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                category === item
                  ? "bg-[#152728] text-white shadow-sm"
                  : "bg-[#f3f5f2] text-[#697a79] hover:bg-[#fff5d9] hover:text-[#152728]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2 border-t border-[#e6eae7] pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#697a79]">
          Explore opportunities selected for your profile.
        </p>

        <div className="flex items-center gap-2">
          <SlidersHorizontal size={15} className="text-[#697a79]" />
          <label
            htmlFor="scholarship-sort"
            className="text-xs font-medium text-[#697a79]"
          >
            Sort by
          </label>

          <select
            id="scholarship-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-lg border border-[#e6eae7] bg-white px-3 py-2 text-xs font-semibold text-[#152728] outline-none focus:border-[#d6ad39]"
          >
            <option value="match">Best Match</option>
            <option value="deadline">Deadline: Soonest</option>
            <option value="amount">Highest Amount</option>
          </select>
        </div>
      </div>
    </section>
  );
}

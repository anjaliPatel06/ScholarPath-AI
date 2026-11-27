"use client";

import {
  Search,
  SlidersHorizontal,
  LayoutList,
  LayoutGrid,
  RotateCcw,
} from "lucide-react";
import {
  scholarshipCategories,
  scholarshipLevels,
  scholarshipStatuses,
} from "./adminScholarshipsData";

export default function AdminScholarshipToolbar({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  status,
  onStatusChange,
  level,
  onLevelChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  hasActiveFilters,
  onReset,
}) {
  return (
    <section className="rounded-2xl border border-[#e6eae7] bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        {/* Search */}
        <div className="relative w-full xl:max-w-md">
          <Search
            size={18}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8a9995]"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by title, provider, ID, or tag..."
            aria-label="Search scholarships"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafbf9] pl-10 pr-4 text-sm text-[#152728] outline-none transition placeholder:text-[#9ba7a3] focus:border-[#d6ad39] focus:ring-4 focus:ring-[#ffca43]/15"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-semibold text-[#697a79]">
            Category:
          </span>

          {scholarshipCategories.map((item) => {
            const selected = category === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => onCategoryChange(item)}
                className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                  selected
                    ? "bg-[#152728] text-white shadow-sm"
                    : "bg-[#f3f5f2] text-[#697a79] hover:bg-[#fff5d9] hover:text-[#152728]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* Secondary Controls */}
      <div className="mt-4 flex flex-col gap-3 border-t border-[#edf0ed] pt-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={15} className="text-[#697a79]" />
            <label
              htmlFor="admin-status-filter"
              className="text-xs font-medium text-[#697a79]"
            >
              Status
            </label>
            <select
              id="admin-status-filter"
              value={status}
              onChange={(e) => onStatusChange(e.target.value)}
              className="h-9 rounded-xl border border-[#e6eae7] bg-[#fafbf9] px-3 text-xs font-semibold text-[#152728] outline-none transition focus:border-[#d6ad39]"
            >
              {scholarshipStatuses.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All Statuses" : item}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="admin-level-filter"
              className="text-xs font-medium text-[#697a79]"
            >
              Level
            </label>
            <select
              id="admin-level-filter"
              value={level}
              onChange={(e) => onLevelChange(e.target.value)}
              className="h-9 rounded-xl border border-[#e6eae7] bg-[#fafbf9] px-3 text-xs font-semibold text-[#152728] outline-none transition focus:border-[#d6ad39]"
            >
              {scholarshipLevels.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All Levels" : item}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="admin-sort-select"
              className="text-xs font-medium text-[#697a79]"
            >
              Sort
            </label>
            <select
              id="admin-sort-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="h-9 rounded-xl border border-[#e6eae7] bg-[#fafbf9] px-3 text-xs font-semibold text-[#152728] outline-none transition focus:border-[#d6ad39]"
            >
              <option value="default">Default Order</option>
              <option value="deadline-asc">Deadline: Soonest</option>
              <option value="amount-desc">Highest Award</option>
              <option value="applicants-desc">Most Applicants</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#e6eae7] px-3 text-xs font-semibold text-[#9a761d] transition hover:border-[#ffca43] hover:bg-[#fff7df]"
            >
              <RotateCcw size={13} />
              Reset
            </button>
          )}
        </div>

        {/* View Switcher */}
        <div
          className="inline-flex w-fit items-center rounded-xl border border-[#e6eae7] bg-[#f7f8f6] p-1"
          role="group"
          aria-label="View layout"
        >
          <button
            type="button"
            onClick={() => onViewModeChange("table")}
            aria-pressed={viewMode === "table"}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              viewMode === "table"
                ? "bg-white text-[#152728] shadow-sm"
                : "text-[#697a79] hover:text-[#152728]"
            }`}
          >
            <LayoutList size={14} />
            Table
          </button>

          <button
            type="button"
            onClick={() => onViewModeChange("grid")}
            aria-pressed={viewMode === "grid"}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              viewMode === "grid"
                ? "bg-white text-[#152728] shadow-sm"
                : "text-[#697a79] hover:text-[#152728]"
            }`}
          >
            <LayoutGrid size={14} />
            Cards
          </button>
        </div>
      </div>
    </section>
  );
}

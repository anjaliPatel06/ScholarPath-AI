"use client";

import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  BadgeCheck,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Eye,
  GraduationCap,
  Pencil,
  SearchX,
  Star,
  Trash2,
  Users,
} from "lucide-react";
import {
  categoryMeta,
  CategoryIcon,
  computeDaysLeft,
  formatDeadlineLabel,
  statusMeta,
  StatusIcon,
} from "./scholarshipMeta";

function getPageNumbers(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) pages.push("ellipsis-start");
  for (let page = start; page <= end; page += 1) {
    pages.push(page);
  }
  if (end < totalPages - 1) pages.push("ellipsis-end");

  pages.push(totalPages);
  return pages;
}

function SortHeaderButton({ label, columnKey, sortConfig, onColumnSort }) {
  const isActive = sortConfig?.key === columnKey;
  const direction = isActive ? sortConfig.direction : null;

  return (
    <button
      type="button"
      onClick={() => onColumnSort(columnKey)}
      className="flex min-h-6 w-full items-center gap-1.5 px-4 py-3.5 text-left text-[11px] font-semibold uppercase tracking-wider text-[#697a79] transition hover:text-[#152728]"
    >
      <span>{label}</span>
      <span aria-hidden="true" className="text-[#9aa6a3]">
        {direction === "ascending" ? (
          <ArrowUp size={13} className="text-[#152728]" />
        ) : direction === "descending" ? (
          <ArrowDown size={13} className="text-[#152728]" />
        ) : (
          <ArrowUpDown size={13} />
        )}
      </span>
    </button>
  );
}

function DeadlineIndicator({ deadline, status, referenceTimestamp }) {
  const label = formatDeadlineLabel(deadline);
  const daysLeft = computeDaysLeft(deadline, referenceTimestamp);

  return (
    <div>
      <p className="whitespace-nowrap text-xs font-medium text-[#152728]">
        {label}
      </p>
      {status === "Closed" || (daysLeft !== null && daysLeft < 0) ? (
        <p className="mt-0.5 text-[11px] font-medium text-rose-600">
          Closed
        </p>
      ) : daysLeft !== null ? (
        <p
          className={`mt-0.5 text-[11px] font-semibold ${
            daysLeft <= 10 ? "text-[#a47a13]" : "text-[#8b9997]"
          }`}
        >
          {daysLeft === 0 ? "Due today" : `${daysLeft} days left`}
        </p>
      ) : null}
    </div>
  );
}

export default function AdminScholarshipList({
  scholarships,
  totalFiltered,
  currentPage,
  totalPages,
  pageSize,
  onPageChange,
  onPageSizeChange,
  viewMode,
  sortConfig,
  sortAnnouncement,
  onColumnSort,
  referenceTimestamp,
  onView,
  onEdit,
  onDelete,
  onToggleFeatured,
  onCycleStatus,
  onResetFilters,
}) {
  const startItem =
    totalFiltered === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalFiltered);
  const pageNumbers = getPageNumbers(currentPage, totalPages);

  return (
    <section className="overflow-hidden rounded-2xl border border-[#e6eae7] bg-white shadow-sm">
      {/* Live region for table sort updates */}
      <p
        className="absolute h-px w-px overflow-hidden whitespace-nowrap [clip-path:inset(50%)]"
        role="status"
      >
        {sortAnnouncement}
      </p>

      {/* Section Top Bar */}
      <div className="flex flex-col justify-between gap-3 border-b border-[#edf0ed] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <h2
            id="admin-scholarships-caption"
            className="font-heading text-lg font-bold text-[#152728]"
          >
            Scholarship Directory
          </h2>
          <p className="mt-0.5 text-xs text-[#8b9997]">
            Click column headers to sort, toggle featured stars, or update status
            in real time.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <label
            htmlFor="admin-page-size"
            className="text-xs font-medium text-[#697a79]"
          >
            Rows per page
          </label>
          <select
            id="admin-page-size"
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="h-9 rounded-xl border border-[#e6eae7] bg-[#fafbf9] px-2.5 text-xs font-semibold text-[#152728] outline-none transition focus:border-[#d6ad39]"
          >
            <option value={6}>6</option>
            <option value={10}>10</option>
            <option value={15}>15</option>
          </select>
        </div>
      </div>

      {/* Empty State */}
      {scholarships.length === 0 ? (
        <div className="px-5 py-16 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f3f5f2] text-[#697a79]">
            <SearchX size={26} />
          </div>
          <h3 className="mt-4 font-heading text-base font-bold text-[#152728]">
            No matching scholarships found
          </h3>
          <p className="mx-auto mt-1.5 max-w-sm text-xs leading-5 text-[#8b9997]">
            Adjust your search query, category pill, or status filters to view
            more scholarship programs.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 rounded-full bg-[#152728] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#203c3d]"
          >
            Reset all filters
          </button>
        </div>
      ) : viewMode === "grid" ? (
        /* Grid Card View */
        <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2 2xl:grid-cols-3 sm:p-6">
          {scholarships.map((item) => {
            const categoryStyle =
              categoryMeta[item.category]?.badge ||
              "bg-[#f3f5f2] text-[#697a79] border-[#e6eae7]";
            const statusInfo = statusMeta[item.status] || statusMeta.Draft;

            return (
              <article
                key={item.id}
                className="group flex flex-col rounded-2xl border border-[#e6eae7] bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ffca43]/80 hover:shadow-lg hover:shadow-[#152728]/[0.05]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f2f5f2] text-[#152728] transition group-hover:bg-[#fff5d9] group-hover:text-[#a47a13]">
                      <CategoryIcon category={item.category} size={21} strokeWidth={1.8} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8b9997]">
                          {item.id}
                        </span>
                        {item.verified && (
                          <BadgeCheck
                            size={14}
                            className="text-emerald-600"
                            title="Verified Provider"
                          />
                        )}
                      </div>
                      <p className="truncate text-xs font-medium text-[#697a79]">
                        {item.provider}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleFeatured(item.id)}
                    aria-label={
                      item.featured
                        ? `Remove ${item.name} from featured`
                        : `Mark ${item.name} as featured`
                    }
                    title={item.featured ? "Featured" : "Mark as featured"}
                    className={`rounded-xl border p-2 transition ${
                      item.featured
                        ? "border-[#ffca43] bg-[#fff5d9] text-[#a47a13]"
                        : "border-[#e6eae7] text-[#8b9997] hover:border-[#ffca43] hover:text-[#a47a13]"
                    }`}
                  >
                    <Star
                      size={15}
                      fill={item.featured ? "currentColor" : "none"}
                    />
                  </button>
                </div>

                <div className="mt-4">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${categoryStyle}`}
                    >
                      {item.category}
                    </span>

                    <button
                      type="button"
                      onClick={() => onCycleStatus(item.id)}
                      title="Click to cycle status"
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold transition hover:opacity-85 ${statusInfo.badge}`}
                    >
                      <StatusIcon status={item.status} size={11} />
                      {item.status}
                    </button>
                  </div>

                  <h3 className="font-heading text-base font-bold leading-snug text-[#152728]">
                    {item.name}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-[#697a79]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-[#f7f8f6] p-3.5">
                  <div>
                    <p className="text-[11px] text-[#8b9997]">Award Value</p>
                    <p className="mt-0.5 font-heading text-base font-bold text-[#152728]">
                      {item.amount}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#8b9997]">Applicants</p>
                    <p className="mt-0.5 flex items-center gap-1.5 font-heading text-base font-bold text-[#152728]">
                      <Users size={14} className="text-[#697a79]" />
                      {item.applicants.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 text-xs text-[#697a79]">
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap size={14} className="text-[#8b9997]" />
                    {item.level}
                  </span>

                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={14} className="text-[#8b9997]" />
                    {formatDeadlineLabel(item.deadline)}
                  </span>
                </div>

                <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#edf0ed] pt-4 mt-4">
                  <button
                    type="button"
                    onClick={() => onView(item)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#f4f6f4] px-3 py-2 text-xs font-semibold text-[#152728] transition hover:bg-[#fff5d9]"
                  >
                    <Eye size={14} />
                    Inspect
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onEdit(item)}
                      aria-label={`Edit ${item.name}`}
                      className="rounded-xl border border-[#e6eae7] p-2 text-[#697a79] transition hover:border-[#152728]/30 hover:bg-[#f7f8f6] hover:text-[#152728]"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(item)}
                      aria-label={`Delete ${item.name}`}
                      className="rounded-xl border border-[#e6eae7] p-2 text-[#697a79] transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        /* Semantic Table View (Desktop) + Mobile Stacked Cards */
        <>
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="admin-scholarships-caption"
            className="hidden overflow-x-auto md:block"
          >
            <table className="w-full min-w-[920px] border-separate border-spacing-0 text-left">
              <caption className="absolute h-px w-px overflow-hidden whitespace-nowrap [clip-path:inset(50%)]">
                Scholarship Directory for Admin Management
              </caption>
              <thead className="sticky top-0 z-10 bg-[#f8f9f7]">
                <tr className="border-b border-[#edf0ed]">
                  <th
                    scope="col"
                    aria-sort={
                      sortConfig?.key === "name"
                        ? sortConfig.direction
                        : undefined
                    }
                    className="border-b border-[#edf0ed] p-0"
                  >
                    <SortHeaderButton
                      label="Scholarship & Provider"
                      columnKey="name"
                      sortConfig={sortConfig}
                      onColumnSort={onColumnSort}
                    />
                  </th>

                  <th
                    scope="col"
                    className="border-b border-[#edf0ed] px-4 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-[#697a79]"
                  >
                    Category & Level
                  </th>

                  <th
                    scope="col"
                    aria-sort={
                      sortConfig?.key === "amount"
                        ? sortConfig.direction
                        : undefined
                    }
                    className="border-b border-[#edf0ed] p-0"
                  >
                    <SortHeaderButton
                      label="Award"
                      columnKey="amount"
                      sortConfig={sortConfig}
                      onColumnSort={onColumnSort}
                    />
                  </th>

                  <th
                    scope="col"
                    aria-sort={
                      sortConfig?.key === "deadline"
                        ? sortConfig.direction
                        : undefined
                    }
                    className="border-b border-[#edf0ed] p-0"
                  >
                    <SortHeaderButton
                      label="Deadline"
                      columnKey="deadline"
                      sortConfig={sortConfig}
                      onColumnSort={onColumnSort}
                    />
                  </th>

                  <th
                    scope="col"
                    aria-sort={
                      sortConfig?.key === "applicants"
                        ? sortConfig.direction
                        : undefined
                    }
                    className="border-b border-[#edf0ed] p-0"
                  >
                    <SortHeaderButton
                      label="Applicants"
                      columnKey="applicants"
                      sortConfig={sortConfig}
                      onColumnSort={onColumnSort}
                    />
                  </th>

                  <th
                    scope="col"
                    className="border-b border-[#edf0ed] px-4 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-[#697a79]"
                  >
                    Status
                  </th>

                  <th
                    scope="col"
                    className="border-b border-[#edf0ed] px-4 py-3.5 text-right text-[11px] font-semibold uppercase tracking-wider text-[#697a79]"
                  >
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {scholarships.map((item) => {
                  const categoryStyle =
                    categoryMeta[item.category]?.badge ||
                    "bg-[#f3f5f2] text-[#697a79] border-[#e6eae7]";
                  const statusInfo = statusMeta[item.status] || statusMeta.Draft;

                  return (
                    <tr
                      key={item.id}
                      className="group transition hover:bg-[#fbfcfa]"
                    >
                      <td className="border-b border-[#edf0ed] px-4 py-4">
                        <div className="flex items-start gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f2f5f2] text-[#152728] transition group-hover:bg-[#fff5d9] group-hover:text-[#a47a13]">
                            <CategoryIcon category={item.category} size={19} strokeWidth={1.8} />
                          </div>

                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => onView(item)}
                                className="truncate text-left text-sm font-bold text-[#152728] transition hover:text-[#9a761d]"
                              >
                                {item.name}
                              </button>
                              {item.verified && (
                                <BadgeCheck
                                  size={15}
                                  className="shrink-0 text-emerald-600"
                                  title="Verified scholarship"
                                />
                              )}
                              {item.featured && (
                                <Star
                                  size={13}
                                  fill="#ffca43"
                                  className="shrink-0 text-[#d5a928]"
                                  title="Featured listing"
                                />
                              )}
                            </div>

                            <p className="mt-0.5 truncate text-xs text-[#697a79]">
                              {item.provider}
                            </p>
                            <p className="mt-0.5 text-[10px] font-semibold tracking-wider text-[#9aa6a3]">
                              {item.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="border-b border-[#edf0ed] px-4 py-4">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${categoryStyle}`}
                        >
                          {item.category}
                        </span>
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-[#697a79]">
                          <GraduationCap size={13} className="text-[#9aa6a3]" />
                          {item.level}
                        </p>
                      </td>

                      <td className="whitespace-nowrap border-b border-[#edf0ed] px-4 py-4">
                        <p className="font-heading text-sm font-bold text-[#152728]">
                          {item.amount}
                        </p>
                      </td>

                      <td className="border-b border-[#edf0ed] px-4 py-4">
                        <DeadlineIndicator
                          deadline={item.deadline}
                          status={item.status}
                          referenceTimestamp={referenceTimestamp}
                        />
                      </td>

                      <td className="whitespace-nowrap border-b border-[#edf0ed] px-4 py-4">
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#f7f8f6] px-2.5 py-1 text-xs font-semibold text-[#152728]">
                          <Users size={13} className="text-[#697a79]" />
                          {item.applicants.toLocaleString("en-IN")}
                        </span>
                      </td>

                      <td className="border-b border-[#edf0ed] px-4 py-4">
                        <button
                          type="button"
                          onClick={() => onCycleStatus(item.id)}
                          title="Click to switch status"
                          className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold transition hover:opacity-80 ${statusInfo.badge}`}
                        >
                          <StatusIcon status={item.status} size={12} />
                          {item.status}
                        </button>
                      </td>

                      <td className="border-b border-[#edf0ed] px-4 py-4 text-right">
                        <div className="inline-flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => onToggleFeatured(item.id)}
                            aria-label={
                              item.featured
                                ? `Unfeature ${item.name}`
                                : `Feature ${item.name}`
                            }
                            title={
                              item.featured ? "Featured" : "Pin as featured"
                            }
                            className={`rounded-lg p-2 transition ${
                              item.featured
                                ? "bg-[#fff5d9] text-[#a47a13]"
                                : "text-[#8b9997] hover:bg-[#fff5d9] hover:text-[#a47a13]"
                            }`}
                          >
                            <Star
                              size={15}
                              fill={item.featured ? "currentColor" : "none"}
                            />
                          </button>

                          <button
                            type="button"
                            onClick={() => onView(item)}
                            aria-label={`View ${item.name}`}
                            title="View details"
                            className="rounded-lg p-2 text-[#697a79] transition hover:bg-[#f2f5f2] hover:text-[#152728]"
                          >
                            <Eye size={15} />
                          </button>

                          <button
                            type="button"
                            onClick={() => onEdit(item)}
                            aria-label={`Edit ${item.name}`}
                            title="Edit scholarship"
                            className="rounded-lg p-2 text-[#697a79] transition hover:bg-[#fff5d9] hover:text-[#152728]"
                          >
                            <Pencil size={15} />
                          </button>

                          <button
                            type="button"
                            onClick={() => onDelete(item)}
                            aria-label={`Delete ${item.name}`}
                            title="Delete scholarship"
                            className="rounded-lg p-2 text-[#697a79] transition hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards (when Table mode is active on narrow screens) */}
          <div className="divide-y divide-[#edf0ed] md:hidden">
            {scholarships.map((item) => {
              const categoryStyle =
                categoryMeta[item.category]?.badge ||
                "bg-[#f3f5f2] text-[#697a79] border-[#e6eae7]";
              const statusInfo = statusMeta[item.status] || statusMeta.Draft;

              return (
                <div key={item.id} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f2f5f2] text-[#152728]">
                        <CategoryIcon category={item.category} size={18} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#152728]">
                          {item.name}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-[#697a79]">
                          {item.provider}
                        </p>
                        <p className="mt-0.5 text-[10px] font-semibold text-[#9aa6a3]">
                          {item.id}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onCycleStatus(item.id)}
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-1 text-[10px] font-semibold ${statusInfo.badge}`}
                    >
                      <StatusIcon status={item.status} size={11} />
                      {item.status}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-bold ${categoryStyle}`}
                    >
                      {item.category}
                    </span>
                    <span className="text-xs font-bold text-[#152728]">
                      {item.amount}
                    </span>
                    <span className="text-xs text-[#697a79]">
                      • {item.applicants} applicants
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#edf0ed] pt-3">
                    <DeadlineIndicator
                      deadline={item.deadline}
                      status={item.status}
                      referenceTimestamp={referenceTimestamp}
                    />

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onView(item)}
                        aria-label={`View ${item.name}`}
                        className="rounded-lg border border-[#e6eae7] p-2 text-[#152728]"
                      >
                        <Eye size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(item)}
                        aria-label={`Edit ${item.name}`}
                        className="rounded-lg border border-[#e6eae7] p-2 text-[#152728]"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(item)}
                        aria-label={`Delete ${item.name}`}
                        className="rounded-lg border border-[#e6eae7] p-2 text-rose-600"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Pagination Footer */}
      <div className="flex flex-col justify-between gap-3 border-t border-[#edf0ed] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
        <p className="text-xs text-[#8b9997]">
          Showing{" "}
          <span className="font-semibold text-[#152728]">
            {startItem} - {endItem}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-[#152728]">{totalFiltered}</span>{" "}
          scholarships
        </p>

        <nav
          aria-label="Scholarship table pagination"
          className="flex flex-wrap items-center gap-1.5"
        >
          <button
            type="button"
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            aria-label="Previous page"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e6eae7] text-[#152728] transition hover:bg-[#f7f8f6] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={16} />
          </button>

          {pageNumbers.map((page, index) =>
            typeof page === "string" ? (
              <span
                key={`${page}-${index}`}
                className="px-1.5 text-xs font-semibold text-[#8b9997]"
              >
                …
              </span>
            ) : (
              <button
                key={page}
                type="button"
                onClick={() => onPageChange(page)}
                aria-current={currentPage === page ? "page" : undefined}
                className={`flex h-9 min-w-9 items-center justify-center rounded-xl px-2.5 text-xs font-bold transition ${
                  currentPage === page
                    ? "bg-[#152728] text-[#ffca43] shadow-sm"
                    : "border border-[#e6eae7] text-[#697a79] hover:border-[#ffca43] hover:bg-[#fff7df] hover:text-[#152728]"
                }`}
              >
                {page}
              </button>
            )
          )}

          <button
            type="button"
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            aria-label="Next page"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e6eae7] text-[#152728] transition hover:bg-[#f7f8f6] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={16} />
          </button>
        </nav>
      </div>
    </section>
  );
}

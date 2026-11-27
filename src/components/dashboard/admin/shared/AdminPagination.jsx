"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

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

export default function AdminPagination({
  currentPage,
  totalPages,
  pageSize,
  totalFiltered,
  itemLabel = "items",
  onPageChange,
  ariaLabel = "Pagination",
}) {
  const startItem =
    totalFiltered === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalFiltered);
  const pageNumbers = getPageNumbers(currentPage, totalPages);

  return (
    <div className="flex flex-col justify-between gap-3 border-t border-[#edf0ed] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
      <p className="text-xs text-[#8b9997]">
        Showing{" "}
        <span className="font-semibold text-[#152728]">
          {startItem} - {endItem}
        </span>{" "}
        of{" "}
        <span className="font-semibold text-[#152728]">{totalFiltered}</span>{" "}
        {itemLabel}
      </p>

      <nav
        aria-label={ariaLabel}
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
  );
}

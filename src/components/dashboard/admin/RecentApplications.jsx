"use client";

import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Search,
  FileText,
} from "lucide-react";

const statusStyles = {
  Submitted: "bg-blue-50 text-blue-700 border-blue-100",
  "Under Review": "bg-amber-50 text-amber-700 border-amber-100",
  Approved: "bg-emerald-50 text-emerald-700 border-emerald-100",
  Rejected: "bg-rose-50 text-rose-700 border-rose-100",
};

export default function RecentApplications({ applications }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");

  const itemsPerPage = 5;

  const filteredApplications = useMemo(() => {
    const query = search.toLowerCase().trim();

    return applications.filter(
      (application) =>
        application.student.toLowerCase().includes(query) ||
        application.scholarship.toLowerCase().includes(query) ||
        application.id.toLowerCase().includes(query)
    );
  }, [applications, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredApplications.length / itemsPerPage)
  );

  const safePage = Math.min(currentPage, totalPages);

  const visibleApplications = filteredApplications.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  );

  const changeSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-[#e6eae7] bg-white">
      <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
        <div>
          <h2 className="font-heading text-lg font-bold text-[#152728]">
            Recent Applications
          </h2>
          <p className="mt-1 text-xs text-[#8b9997]">
            Review the latest student submissions
          </p>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8b9997]"
          />
          <input
            value={search}
            onChange={(e) => changeSearch(e.target.value)}
            placeholder="Search student or scholarship..."
            className="h-10 w-full rounded-xl border border-[#e6eae7] bg-[#fbfcfa] pl-10 pr-3 text-xs text-[#152728] outline-none transition focus:border-[#152728]/40 focus:ring-4 focus:ring-[#152728]/5"
          />
        </div>
      </div>

      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[700px] text-left">
          <thead>
            <tr className="border-y border-[#edf0ed] bg-[#f8f9f7]">
              {["Student", "Scholarship", "Applied On", "Status", ""].map(
                (heading) => (
                  <th
                    key={heading}
                    className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-[#8b9997]"
                  >
                    {heading}
                  </th>
                )
              )}
            </tr>
          </thead>

          <tbody>
            {visibleApplications.map((application) => (
              <tr
                key={application.id}
                className="border-b border-[#edf0ed] last:border-0 transition hover:bg-[#fbfcfa]"
              >
                <td className="px-5 py-4">
                  <p className="text-sm font-semibold text-[#152728]">
                    {application.student}
                  </p>
                  <p className="mt-1 text-[10px] text-[#9aa6a3]">
                    {application.id}
                  </p>
                </td>

                <td className="max-w-[220px] px-5 py-4">
                  <p className="truncate text-sm font-medium text-[#435451]">
                    {application.scholarship}
                  </p>
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-xs text-[#697a79]">
                  {application.date}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`inline-flex whitespace-nowrap rounded-full border px-2.5 py-1.5 text-[10px] font-semibold ${statusStyles[application.status]}`}
                  >
                    {application.status}
                  </span>
                </td>

                <td className="px-5 py-4 text-right">
                  <button
                    type="button"
                    title="View application"
                    className="rounded-lg p-2 text-[#697a79] transition hover:bg-[#fff7df] hover:text-[#152728]"
                  >
                    <ArrowUpRight size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="divide-y divide-[#edf0ed] md:hidden">
        {visibleApplications.map((application) => (
          <div key={application.id} className="space-y-3 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-start gap-3">
                <div className="rounded-xl bg-[#f2f5f2] p-2.5 text-[#152728]">
                  <FileText size={18} />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#152728]">
                    {application.student}
                  </p>
                  <p className="mt-1 text-[10px] text-[#9aa6a3]">
                    {application.id}
                  </p>
                </div>
              </div>

              <span
                className={`shrink-0 rounded-full border px-2 py-1 text-[10px] font-semibold ${statusStyles[application.status]}`}
              >
                {application.status}
              </span>
            </div>

            <p className="text-xs text-[#435451]">
              {application.scholarship}
            </p>

            <p className="text-[11px] text-[#8b9997]">
              Applied on {application.date}
            </p>
          </div>
        ))}
      </div>

      {visibleApplications.length === 0 && (
        <div className="px-5 py-12 text-center">
          <Search size={24} className="mx-auto text-[#9aa6a3]" />
          <p className="mt-3 text-sm font-semibold text-[#152728]">
            No applications found
          </p>
          <p className="mt-1 text-xs text-[#8b9997]">
            Try another student name or scholarship.
          </p>
        </div>
      )}

      <div className="flex flex-col justify-between gap-3 border-t border-[#edf0ed] px-5 py-4 sm:flex-row sm:items-center">
        <p className="text-xs text-[#8b9997]">
          Showing{" "}
          <span className="font-semibold text-[#152728]">
            {filteredApplications.length === 0
              ? 0
              : (safePage - 1) * itemsPerPage + 1}
            {" - "}
            {Math.min(safePage * itemsPerPage, filteredApplications.length)}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-[#152728]">
            {filteredApplications.length}
          </span>{" "}
          applications
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
            disabled={safePage === 1}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e6eae7] text-[#152728] transition hover:bg-[#f7f8f6] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={17} />
          </button>

          <span className="min-w-16 text-center text-xs font-semibold text-[#152728]">
            Page {safePage} of {totalPages}
          </span>

          <button
            type="button"
            onClick={() =>
              setCurrentPage((page) => Math.min(totalPages, page + 1))
            }
            disabled={safePage === totalPages}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e6eae7] text-[#152728] transition hover:bg-[#f7f8f6] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
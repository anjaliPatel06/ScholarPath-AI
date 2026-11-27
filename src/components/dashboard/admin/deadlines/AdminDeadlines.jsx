"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { toast } from "react-hot-toast";
import {
  ArrowLeft,
  BellRing,
  CalendarClock,
  CalendarPlus,
  CheckCircle2,
  Clock3,
  Lock,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  SearchX,
  Trash2,
  Users,
  XCircle,
} from "lucide-react";

import {
  deadlineStatuses,
  initialAdminDeadlines,
} from "./adminDeadlinesData";
import { DeadlineDeleteModal, DeadlineFormModal } from "./DeadlineModals";
import AdminPagination from "../shared/AdminPagination";
import { categoryBadgeStyles } from "../shared/adminHelpers";

const emptySubscribe = () => () => {};
const getServerSnapshot = () => null;
const getClientTodayUtc = () => {
  const now = new Date();
  return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
};

const statusStyles = {
  Urgent: "bg-rose-50 text-rose-700 border-rose-200/80",
  Upcoming: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
  Extended: "bg-[#fff5d9] text-[#9a6b00] border-[#f4dc95]",
  Closed: "bg-slate-100 text-slate-600 border-slate-200",
};

function DeadlineStatusIcon({ status }) {
  if (status === "Urgent") return <Clock3 size={12} />;
  if (status === "Extended") return <CalendarPlus size={12} />;
  if (status === "Closed") return <XCircle size={12} />;
  return <CheckCircle2 size={12} />;
}

function getMonthDayParts(dateStr) {
  const parts = (dateStr || "").split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return { month: "—", day: "--", year: "" };
  }
  const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  return {
    month: dt.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }).toUpperCase(),
    day: String(parts[2]).padStart(2, "0"),
    year: String(parts[0]),
  };
}

function getDaysLeft(dateStr, referenceTimestamp) {
  if (!dateStr || referenceTimestamp == null) return null;
  const parts = dateStr.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  const target = Date.UTC(parts[0], parts[1] - 1, parts[2]);
  return Math.ceil((target - referenceTimestamp) / (1000 * 60 * 60 * 24));
}

function shiftIsoDate(dateStr, days) {
  const parts = (dateStr || "2026-12-31").split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;
  const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2] + days));
  return dt.toISOString().slice(0, 10);
}

export default function AdminDeadlines() {
  const [deadlines, setDeadlines] = useState(initialAdminDeadlines);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  const referenceTimestamp = useSyncExternalStore(
    emptySubscribe,
    getClientTodayUtc,
    getServerSnapshot
  );

  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);

  const bucketCounts = useMemo(
    () => ({
      Urgent: deadlines.filter((d) => d.status === "Urgent").length,
      Upcoming: deadlines.filter((d) => d.status === "Upcoming").length,
      ExtendedOrClosed: deadlines.filter(
        (d) => d.status === "Extended" || d.status === "Closed"
      ).length,
      unsentUrgent: deadlines.filter(
        (d) =>
          (d.status === "Urgent" || d.status === "Extended") && !d.reminderSent
      ).length,
    }),
    [deadlines]
  );

  const filteredAndSorted = useMemo(() => {
    const query = search.toLowerCase().trim();
    const filtered = deadlines.filter((item) => {
      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;
      const matchesSearch =
        query === "" ||
        item.scholarshipName.toLowerCase().includes(query) ||
        item.provider.toLowerCase().includes(query) ||
        item.id.toLowerCase().includes(query);
      return matchesStatus && matchesSearch;
    });

    return [...filtered].sort(
      (a, b) =>
        new Date(`${a.deadline}T00:00:00Z`).getTime() -
        new Date(`${b.deadline}T00:00:00Z`).getTime()
    );
  }, [deadlines, search, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAndSorted.length / pageSize)
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginated = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredAndSorted.slice(start, start + pageSize);
  }, [filteredAndSorted, safePage, pageSize]);

  const hasActiveFilters = search.trim() !== "" || statusFilter !== "All";

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setCurrentPage(1);
  };

  const handleSave = (payload) => {
    if (editingItem) {
      setDeadlines((prev) =>
        prev.map((item) =>
          item.id === editingItem.id ? { ...item, ...payload } : item
        )
      );
      toast.success(`Updated deadline for "${payload.scholarshipName}".`);
    } else {
      const nextNum = deadlines.length + 1;
      setDeadlines((prev) => [
        {
          ...payload,
          id: `DL-2026-${String(nextNum).padStart(3, "0")}`,
          applicantsPending: 0,
          reminderSent: false,
        },
        ...prev,
      ]);
      setCurrentPage(1);
      toast.success(`Scheduled "${payload.scholarshipName}".`);
    }

    setFormOpen(false);
    setEditingItem(null);
  };

  const handleQuickExtend7Days = (item) => {
    const nextDate = shiftIsoDate(item.deadline, 7);
    setDeadlines((prev) =>
      prev.map((d) =>
        d.id === item.id
          ? {
              ...d,
              deadline: nextDate,
              status: "Extended",
              extendedCount: (d.extendedCount || 0) + 1,
            }
          : d
      )
    );
    toast.success(`Extended "${item.scholarshipName}" by +7 days.`);
  };

  const handleSendReminder = (item) => {
    setDeadlines((prev) =>
      prev.map((d) => (d.id === item.id ? { ...d, reminderSent: true } : d))
    );
    toast.success(
      `Sent deadline reminder to ${item.applicantsPending} students for "${item.scholarshipName}".`
    );
  };

  const handleSendBulkReminders = () => {
    if (bucketCounts.unsentUrgent === 0) {
      toast("All urgent & extended deadlines already have reminders sent.");
      return;
    }
    setDeadlines((prev) =>
      prev.map((d) =>
        (d.status === "Urgent" || d.status === "Extended") && !d.reminderSent
          ? { ...d, reminderSent: true }
          : d
      )
    );
    toast.success(
      `Dispatched reminders for ${bucketCounts.unsentUrgent} urgent deadline(s).`
    );
  };

  const handleDelete = (id) => {
    const target = deadlines.find((d) => d.id === id);
    setDeadlines((prev) => prev.filter((d) => d.id !== id));
    setDeletingItem(null);
    toast.success(
      target ? `Removed "${target.scholarshipName}".` : "Deadline removed."
    );
  };

  return (
    <div className="mx-auto max-w-[1500px] space-y-6 pb-8">
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-[#e6eae7] bg-white p-5 sm:flex-row sm:items-center sm:px-7">
        <div>
          <div className="mb-1.5 flex items-center gap-2 text-xs">
            <Link
              href="/dashboard/admin"
              className="inline-flex items-center gap-1 text-[#697a79] hover:text-[#152728]"
            >
              <ArrowLeft size={13} />
              Admin Overview
            </Link>
            <span className="text-[#c5ceca]">/</span>
            <span className="font-semibold text-[#a47a13]">
              Timeline &amp; Cutoffs
            </span>
          </div>
          <h1 className="font-heading text-2xl font-bold text-[#152728]">
            Deadlines Agenda
          </h1>
          <p className="mt-1 text-xs text-[#697a79]">
            Chronological closing calendar with one-click +7d extensions and
            student draft reminders.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleSendBulkReminders}
            className="inline-flex items-center gap-2 rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-4 py-2.5 text-xs font-semibold text-[#152728] hover:bg-[#fff7df]"
          >
            <BellRing size={15} className="text-[#a47a13]" />
            Nudge Urgent ({bucketCounts.unsentUrgent})
          </button>

          <button
            type="button"
            onClick={() => {
              setEditingItem(null);
              setFormOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-[#152728] px-4 py-2.5 text-xs font-bold text-[#ffca43] transition hover:bg-[#203c3d]"
          >
            <Plus size={16} />
            Schedule Deadline
          </button>
        </div>
      </section>

      {/* 3 Clickable Urgency Buckets */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <button
          type="button"
          onClick={() => {
            setStatusFilter(statusFilter === "Urgent" ? "All" : "Urgent");
            setCurrentPage(1);
          }}
          className={`flex items-center justify-between rounded-2xl border p-5 text-left transition ${
            statusFilter === "Urgent"
              ? "border-rose-400 bg-rose-50/70 shadow-sm"
              : "border-rose-200/70 bg-rose-50/40 hover:border-rose-300"
          }`}
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-rose-700">
              Closing Urgently
            </p>
            <p className="mt-1 font-heading text-3xl font-bold text-[#152728]">
              {bucketCounts.Urgent}
            </p>
            <p className="mt-1 text-xs text-[#697a79]">
              Immediate attention &amp; nudges needed
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-700">
            <CalendarClock size={22} />
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            setStatusFilter(statusFilter === "Upcoming" ? "All" : "Upcoming");
            setCurrentPage(1);
          }}
          className={`flex items-center justify-between rounded-2xl border p-5 text-left transition ${
            statusFilter === "Upcoming"
              ? "border-emerald-400 bg-emerald-50/70 shadow-sm"
              : "border-[#e6eae7] bg-white hover:border-emerald-300"
          }`}
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Upcoming Windows
            </p>
            <p className="mt-1 font-heading text-3xl font-bold text-[#152728]">
              {bucketCounts.Upcoming}
            </p>
            <p className="mt-1 text-xs text-[#697a79]">
              Open and accepting applications
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
            <CheckCircle2 size={22} />
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            setStatusFilter(statusFilter === "Extended" ? "All" : "Extended");
            setCurrentPage(1);
          }}
          className={`flex items-center justify-between rounded-2xl border p-5 text-left transition ${
            statusFilter === "Extended"
              ? "border-[#ffca43] bg-[#fff9e6] shadow-sm"
              : "border-[#e6eae7] bg-white hover:border-[#ffca43]"
          }`}
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#9a6b00]">
              Extended / Closed
            </p>
            <p className="mt-1 font-heading text-3xl font-bold text-[#152728]">
              {bucketCounts.ExtendedOrClosed}
            </p>
            <p className="mt-1 text-xs text-[#697a79]">
              Modified windows or completed cycles
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff5d9] text-[#a47a13]">
            <CalendarPlus size={22} />
          </div>
        </button>
      </section>

      {/* Filter Bar */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e6eae7] bg-white p-4">
        <div className="relative min-w-[220px] flex-1">
          <Search
            size={16}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8a9995]"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search scholarship or provider..."
            aria-label="Search deadlines"
            className="h-10 w-full rounded-xl border border-[#e6eae7] bg-[#fafbf9] pl-9 pr-3 text-xs text-[#152728] outline-none focus:border-[#d6ad39]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter by deadline status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="h-10 rounded-xl border border-[#e6eae7] bg-[#fafbf9] px-3 text-xs font-semibold text-[#152728]"
          >
            {deadlineStatuses.map((st) => (
              <option key={st} value={st}>
                {st === "All" ? "All Windows" : st}
              </option>
            ))}
          </select>

          <select
            aria-label="Deadlines per page"
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="h-10 rounded-xl border border-[#e6eae7] bg-[#fafbf9] px-3 text-xs font-semibold text-[#152728]"
          >
            <option value={6}>6 / page</option>
            <option value={10}>10 / page</option>
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex h-10 items-center gap-1 rounded-xl border border-[#e6eae7] px-3 text-xs font-semibold text-[#9a761d] hover:bg-[#fff7df]"
            >
              <RotateCcw size={12} />
              Reset
            </button>
          )}
        </div>
      </section>

      {/* Chronological Timeline Agenda */}
      <section className="overflow-hidden rounded-2xl border border-[#e6eae7] bg-white">
        {paginated.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <SearchX size={28} className="mx-auto text-[#8b9997]" />
            <p className="mt-3 font-heading text-base font-bold text-[#152728]">
              No deadline windows match
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-full bg-[#152728] px-5 py-2 text-xs font-semibold text-white"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#edf0ed]">
            {paginated.map((item) => {
              const dateParts = getMonthDayParts(item.deadline);
              const daysLeft = getDaysLeft(item.deadline, referenceTimestamp);

              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between gap-4 p-4 transition hover:bg-[#fbfcfa] sm:flex-row sm:items-center sm:px-6 sm:py-5"
                >
                  {/* Calendar Date Tile + Info */}
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border text-center ${
                        item.status === "Urgent"
                          ? "border-rose-200 bg-rose-50 text-rose-700"
                          : item.status === "Closed"
                          ? "border-[#e6eae7] bg-[#f4f6f4] text-[#8b9997]"
                          : "border-[#152728] bg-[#152728] text-white"
                      }`}
                    >
                      <span className="text-[10px] font-bold tracking-wider opacity-80">
                        {dateParts.month}
                      </span>
                      <span className="font-heading text-xl font-bold leading-none">
                        {dateParts.day}
                      </span>
                      <span className="mt-0.5 text-[9px] opacity-70">
                        {dateParts.year}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${
                            statusStyles[item.status]
                          }`}
                        >
                          <DeadlineStatusIcon status={item.status} />
                          {item.status}
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                            categoryBadgeStyles[item.category]
                          }`}
                        >
                          {item.category}
                        </span>
                        {daysLeft !== null && (
                          <span
                            className={`text-[11px] font-bold ${
                              daysLeft < 0
                                ? "text-rose-600"
                                : daysLeft <= 10
                                ? "text-[#a47a13]"
                                : "text-[#697a79]"
                            }`}
                          >
                            {daysLeft < 0
                              ? "Closed"
                              : daysLeft === 0
                              ? "Due today"
                              : `${daysLeft} days left`}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-1.5 font-heading text-base font-bold text-[#152728]">
                        {item.scholarshipName}
                      </h3>
                      <p className="mt-0.5 flex flex-wrap items-center gap-3 text-xs text-[#697a79]">
                        <span>{item.provider}</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#152728]">
                          <Users size={12} className="text-[#a47a13]" />
                          {item.applicantsPending} incomplete drafts
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Lock size={11} />
                          {item.autoClose ? "Auto-lock" : "Manual"}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Quick Timeline Actions */}
                  <div className="flex flex-wrap items-center gap-2 self-end sm:self-center">
                    <button
                      type="button"
                      disabled={item.status === "Closed"}
                      onClick={() => handleQuickExtend7Days(item)}
                      className="inline-flex items-center gap-1 rounded-xl border border-[#e6eae7] bg-white px-3 py-2 text-xs font-semibold text-[#152728] transition hover:border-[#ffca43] hover:bg-[#fff7df] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <CalendarPlus size={13} className="text-[#a47a13]" />
                      +7 Days
                    </button>

                    <button
                      type="button"
                      disabled={item.status === "Closed"}
                      onClick={() => handleSendReminder(item)}
                      className={`inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-40 ${
                        item.reminderSent
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-[#152728] text-[#ffca43] hover:bg-[#203c3d]"
                      }`}
                    >
                      <BellRing size={13} />
                      {item.reminderSent ? "Nudged" : "Nudge"}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setEditingItem(item);
                        setFormOpen(true);
                      }}
                      aria-label={`Edit deadline for ${item.scholarshipName}`}
                      className="rounded-xl border border-[#e6eae7] p-2 text-[#697a79] hover:bg-[#f2f5f2] hover:text-[#152728]"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeletingItem(item)}
                      aria-label={`Delete deadline ${item.scholarshipName}`}
                      className="rounded-xl border border-[#e6eae7] p-2 text-[#697a79] hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <AdminPagination
          currentPage={safePage}
          totalPages={totalPages}
          pageSize={pageSize}
          totalFiltered={filteredAndSorted.length}
          itemLabel="deadlines"
          onPageChange={setCurrentPage}
          ariaLabel="Deadlines pagination"
        />
      </section>

      <DeadlineFormModal
        isOpen={formOpen}
        initialData={editingItem}
        onClose={() => {
          setFormOpen(false);
          setEditingItem(null);
        }}
        onSave={handleSave}
      />

      <DeadlineDeleteModal
        deadlineItem={deletingItem}
        onClose={() => setDeletingItem(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}

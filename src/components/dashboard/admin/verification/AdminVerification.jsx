"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "react-hot-toast";
import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  CheckCheck,
  CheckCircle2,
  Clock3,
  Database,
  Download,
  FileCheck2,
  Flag,
  RotateCcw,
  Search,
  SearchX,
  ShieldCheck,
  Sparkles,
  UserRound,
  XCircle,
} from "lucide-react";

import {
  initialVerificationItems,
  verificationPriorities,
  verificationStatuses,
  verificationTypes,
} from "./verificationData";
import VerificationAuditModal from "./VerificationAuditModal";
import AdminPagination from "../shared/AdminPagination";
import { exportRowsToCsv } from "../shared/adminHelpers";

const statusStyles = {
  Verified: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
  "Pending Review": "bg-blue-50 text-blue-700 border-blue-200/80",
  Flagged: "bg-[#fff5d9] text-[#9a6b00] border-[#f4dc95]",
  Rejected: "bg-rose-50 text-rose-700 border-rose-200/80",
};

const statusBorderAccent = {
  Verified: "border-l-emerald-500",
  "Pending Review": "border-l-blue-500",
  Flagged: "border-l-[#ffca43]",
  Rejected: "border-l-rose-500",
};

function TypeIcon({ type, size = 18 }) {
  if (type === "Student Document") return <FileCheck2 size={size} />;
  if (type === "Provider KYC") return <Building2 size={size} />;
  return <Database size={size} />;
}

function StatusIcon({ status }) {
  if (status === "Verified") return <CheckCircle2 size={12} />;
  if (status === "Pending Review") return <Clock3 size={12} />;
  if (status === "Flagged") return <Flag size={12} />;
  return <XCircle size={12} />;
}

export default function AdminVerification() {
  const [items, setItems] = useState(initialVerificationItems);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  const [selectedId, setSelectedId] = useState(initialVerificationItems[0].id);
  const [mobileAuditItem, setMobileAuditItem] = useState(null);
  const [noteDrafts, setNoteDrafts] = useState({});

  const verifiedCount = useMemo(
    () => items.filter((i) => i.status === "Verified").length,
    [items]
  );
  const pendingCount = useMemo(
    () => items.filter((i) => i.status === "Pending Review").length,
    [items]
  );
  const flaggedCount = useMemo(
    () => items.filter((i) => i.status === "Flagged").length,
    [items]
  );
  const highConfidencePending = useMemo(
    () =>
      items.filter(
        (i) => i.status === "Pending Review" && i.aiConfidence >= 95
      ).length,
    [items]
  );

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim();
    return items.filter((item) => {
      const matchesType = typeFilter === "All" || item.type === typeFilter;
      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;
      const matchesPriority =
        priorityFilter === "All" || item.priority === priorityFilter;
      const matchesSearch =
        query === "" ||
        item.subjectTitle.toLowerCase().includes(query) ||
        item.submittedBy.toLowerCase().includes(query) ||
        item.relatedProgram.toLowerCase().includes(query) ||
        item.id.toLowerCase().includes(query);

      return matchesType && matchesStatus && matchesPriority && matchesSearch;
    });
  }, [items, search, typeFilter, statusFilter, priorityFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage, pageSize]);

  const activeRecord = useMemo(() => {
    return (
      items.find((i) => i.id === selectedId) || paginated[0] || items[0] || null
    );
  }, [items, selectedId, paginated]);

  const activeNote = activeRecord
    ? noteDrafts[activeRecord.id] ?? activeRecord.reviewerNotes ?? ""
    : "";

  const hasActiveFilters =
    search.trim() !== "" ||
    typeFilter !== "All" ||
    statusFilter !== "All" ||
    priorityFilter !== "All";

  const resetFilters = () => {
    setSearch("");
    setTypeFilter("All");
    setStatusFilter("All");
    setPriorityFilter("All");
    setCurrentPage(1);
  };

  const handleDecision = (id, nextStatus, notes) => {
    const target = items.find((i) => i.id === id);
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: nextStatus,
              reviewerNotes: notes ?? item.reviewerNotes,
            }
          : item
      )
    );
    toast.success(`${target?.id || "Record"} marked as ${nextStatus}.`);
  };

  const handleBulkVerify = () => {
    if (highConfidencePending === 0) {
      toast("No pending records with >= 95% AI confidence.");
      return;
    }

    setItems((prev) =>
      prev.map((item) =>
        item.status === "Pending Review" && item.aiConfidence >= 95
          ? {
              ...item,
              status: "Verified",
              reviewerNotes:
                item.reviewerNotes || "Batch verified (>= 95% AI confidence).",
            }
          : item
      )
    );
    toast.success(`Verified ${highConfidencePending} high-confidence records.`);
  };

  const handleExport = () => {
    if (filtered.length === 0) {
      toast.error("No verification records to export.");
      return;
    }

    exportRowsToCsv(
      "scholarpath-verification-audit.csv",
      [
        "ID",
        "Type",
        "Subject",
        "Submitted By",
        "Program",
        "AI Confidence",
        "Priority",
        "Status",
      ],
      filtered.map((i) => [
        i.id,
        i.type,
        i.subjectTitle,
        i.submittedBy,
        i.relatedProgram,
        `${i.aiConfidence}%`,
        i.priority,
        i.status,
      ])
    );
    toast.success(`Exported ${filtered.length} audit records.`);
  };

  const verifiedPct =
    items.length > 0 ? Math.round((verifiedCount / items.length) * 100) : 0;

  return (
    <div className="mx-auto max-w-[1500px] space-y-6 pb-8">
      {/* Compact Header + Verification Health Meter */}
      <section className="rounded-2xl border border-[#e6eae7] bg-white p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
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
                Data Integrity &amp; KYC
              </span>
            </div>
            <h1 className="font-heading text-2xl font-bold text-[#152728]">
              Data Verification Workbench
            </h1>
            <p className="mt-1 text-xs text-[#697a79]">
              Select any queue record on the left to inspect AI extraction
              signals and submit your audit decision on the right.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-2 rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-4 py-2.5 text-xs font-semibold text-[#152728] hover:bg-[#f2f5f2]"
            >
              <Download size={15} />
              Export Log
            </button>
            <button
              type="button"
              onClick={handleBulkVerify}
              className="inline-flex items-center gap-2 rounded-xl bg-[#152728] px-4 py-2.5 text-xs font-bold text-[#ffca43] transition hover:bg-[#203c3d]"
            >
              <CheckCheck size={16} />
              Verify 95%+ AI ({highConfidencePending})
            </button>
          </div>
        </div>

        {/* Inline Health Progress Bar */}
        <div className="mt-5 grid grid-cols-1 items-center gap-4 rounded-xl bg-[#f7f8f6] p-4 md:grid-cols-[1fr_auto]">
          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-semibold text-[#152728]">
                Queue Completion Rate
              </span>
              <span className="font-bold text-[#278653]">
                {verifiedPct}% Verified ({verifiedCount}/{items.length})
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[#e3e8e4]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#152728] to-[#ffca43] transition-all duration-500"
                style={{ width: `${verifiedPct}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-lg bg-blue-50 px-3 py-1.5 font-semibold text-blue-700">
              {pendingCount} Pending
            </span>
            <span className="rounded-lg bg-[#fff5d9] px-3 py-1.5 font-semibold text-[#9a6b00]">
              {flaggedCount} Flagged
            </span>
          </div>
        </div>
      </section>

      {/* Master-Detail Split Workbench */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_1fr]">
        {/* Left: Queue List */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#e6eae7] bg-white p-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {verificationTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    setTypeFilter(type);
                    setCurrentPage(1);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    typeFilter === type
                      ? "bg-[#152728] text-[#ffca43]"
                      : "bg-[#f4f6f4] text-[#697a79] hover:bg-[#fff5d9] hover:text-[#152728]"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <div className="relative min-w-[180px] flex-1">
                <Search
                  size={15}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8a9995]"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search queue..."
                  aria-label="Search verification queue"
                  className="h-9 w-full rounded-lg border border-[#e6eae7] bg-[#fafbf9] pl-8 pr-3 text-xs text-[#152728] outline-none focus:border-[#d6ad39]"
                />
              </div>

              <select
                aria-label="Filter by status"
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="h-9 rounded-lg border border-[#e6eae7] bg-[#fafbf9] px-2.5 text-xs font-semibold text-[#152728]"
              >
                {verificationStatuses.map((st) => (
                  <option key={st} value={st}>
                    {st === "All" ? "All Statuses" : st}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by priority"
                value={priorityFilter}
                onChange={(e) => {
                  setPriorityFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="h-9 rounded-lg border border-[#e6eae7] bg-[#fafbf9] px-2.5 text-xs font-semibold text-[#152728]"
              >
                {verificationPriorities.map((p) => (
                  <option key={p} value={p}>
                    {p === "All" ? "Priority: All" : p}
                  </option>
                ))}
              </select>

              <select
                aria-label="Queue rows per page"
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="h-9 rounded-lg border border-[#e6eae7] bg-[#fafbf9] px-2 text-xs font-semibold text-[#152728]"
              >
                <option value={6}>6 / page</option>
                <option value={10}>10 / page</option>
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#e6eae7] px-2.5 text-xs font-semibold text-[#9a761d] hover:bg-[#fff7df]"
                >
                  <RotateCcw size={12} />
                  Reset
                </button>
              )}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#e6eae7] bg-white">
            {paginated.length === 0 ? (
              <div className="px-5 py-14 text-center">
                <SearchX size={26} className="mx-auto text-[#8b9997]" />
                <p className="mt-3 font-heading text-sm font-bold text-[#152728]">
                  No records in queue
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-3 rounded-full bg-[#152728] px-4 py-1.5 text-xs font-semibold text-white"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[#edf0ed]">
                {paginated.map((item) => {
                  const isSelected = activeRecord?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(item.id);
                        if (
                          typeof window !== "undefined" &&
                          window.innerWidth < 1024
                        ) {
                          setMobileAuditItem(item);
                        }
                      }}
                      className={`flex w-full items-start justify-between gap-3 border-l-4 p-4 text-left transition ${
                        statusBorderAccent[item.status]
                      } ${
                        isSelected
                          ? "bg-[#fffcf2]"
                          : "bg-white hover:bg-[#fafcfb]"
                      }`}
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                            isSelected
                              ? "bg-[#152728] text-[#ffca43]"
                              : "bg-[#f2f5f2] text-[#152728]"
                          }`}
                        >
                          <TypeIcon type={item.type} size={17} />
                        </div>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-[10px] font-bold text-[#8b9997]">
                              {item.id}
                            </span>
                            <span className="text-[10px] font-semibold text-[#697a79]">
                              • {item.type}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate text-sm font-bold text-[#152728]">
                            {item.subjectTitle}
                          </p>
                          <p className="mt-0.5 truncate text-xs text-[#697a79]">
                            {item.submittedBy} • {item.submittedAt}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-col items-end gap-1.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                            statusStyles[item.status]
                          }`}
                        >
                          <StatusIcon status={item.status} />
                          {item.status}
                        </span>
                        <span className="text-[11px] font-bold text-[#152728]">
                          AI {item.aiConfidence}%
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            <AdminPagination
              currentPage={safePage}
              totalPages={totalPages}
              pageSize={pageSize}
              totalFiltered={filtered.length}
              itemLabel="records"
              onPageChange={setCurrentPage}
              ariaLabel="Verification queue pagination"
            />
          </div>
        </div>

        {/* Right Sticky Audit Inspector (Desktop) */}
        <aside className="hidden lg:block lg:sticky lg:top-[96px] lg:self-start">
          {activeRecord ? (
            <div className="overflow-hidden rounded-2xl border border-[#e6eae7] bg-white shadow-sm">
              <div className="bg-gradient-to-br from-[#152728] via-[#102227] to-[#0f2028] p-5 text-white">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffca43]/15 px-2.5 py-1 text-[10px] font-bold text-[#ffca43]">
                    <Sparkles size={11} />
                    {activeRecord.id} • {activeRecord.type.toUpperCase()}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${
                      statusStyles[activeRecord.status]
                    }`}
                  >
                    <StatusIcon status={activeRecord.status} />
                    {activeRecord.status}
                  </span>
                </div>

                <h2 className="mt-3 font-heading text-lg font-bold leading-snug">
                  {activeRecord.subjectTitle}
                </h2>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-white/70">
                  <UserRound size={12} />
                  {activeRecord.submittedBy} • {activeRecord.relatedProgram}
                </p>
              </div>

              <div className="space-y-4 p-5">
                <div className="rounded-xl bg-[#f7f8f6] p-3.5">
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#697a79]">
                      AI Confidence Score
                    </span>
                    <span className="font-heading text-base font-bold text-[#152728]">
                      {activeRecord.aiConfidence}%
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#e3e8e4]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#152728] to-[#ffca43]"
                      style={{ width: `${activeRecord.aiConfidence}%` }}
                    />
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#8b9997]">
                    Extracted Verification Summary
                  </p>
                  <p className="mt-1.5 rounded-xl border border-[#e6eae7] bg-[#fafcfb] p-3.5 text-xs leading-5 text-[#435451]">
                    {activeRecord.extractedSummary}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#8b9997]">
                    Automated Signals
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {activeRecord.checks.map((check) => {
                      const isWarn =
                        check.toLowerCase().includes("pending") ||
                        check.toLowerCase().includes("missing") ||
                        check.toLowerCase().includes("outdated") ||
                        check.toLowerCase().includes("invalid") ||
                        check.toLowerCase().includes("low") ||
                        check.toLowerCase().includes("gap");
                      return (
                        <span
                          key={check}
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                            isWarn
                              ? "border-amber-200 bg-amber-50 text-amber-800"
                              : "border-emerald-200 bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {isWarn ? (
                            <AlertTriangle size={11} />
                          ) : (
                            <ShieldCheck size={11} />
                          )}
                          {check}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inspector-notes"
                    className="mb-1.5 block text-xs font-semibold text-[#152728]"
                  >
                    Reviewer Audit Notes
                  </label>
                  <textarea
                    id="inspector-notes"
                    rows={3}
                    value={activeNote}
                    onChange={(e) =>
                      setNoteDrafts((prev) => ({
                        ...prev,
                        [activeRecord.id]: e.target.value,
                      }))
                    }
                    placeholder="Write audit remarks or rejection reason..."
                    className="w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] p-3 text-xs text-[#152728] outline-none focus:border-[#d6ad39]"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2 border-t border-[#edf0ed] pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      handleDecision(activeRecord.id, "Rejected", activeNote)
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 py-2.5 text-xs font-bold text-rose-700 transition hover:bg-rose-100"
                  >
                    <XCircle size={14} />
                    Reject
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleDecision(activeRecord.id, "Flagged", activeNote)
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#f4dc95] bg-[#fff5d9] py-2.5 text-xs font-bold text-[#9a6b00] transition hover:bg-[#ffebb3]"
                  >
                    <Flag size={14} />
                    Flag
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleDecision(activeRecord.id, "Verified", activeNote)
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#152728] py-2.5 text-xs font-bold text-[#ffca43] transition hover:bg-[#203c3d]"
                  >
                    <CheckCircle2 size={14} />
                    Verify
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </aside>
      </div>

      {/* Mobile Audit Modal */}
      <VerificationAuditModal
        item={mobileAuditItem}
        onClose={() => setMobileAuditItem(null)}
        onDecision={handleDecision}
      />
    </div>
  );
}

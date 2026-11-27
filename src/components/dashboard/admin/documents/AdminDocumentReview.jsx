"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "react-hot-toast";
import {
  ArrowLeft,
  CheckCheck,
  CheckCircle2,
  Clock3,
  Download,
  Eye,
  FileImage,
  FileText,
  Folder,
  RefreshCw,
  RotateCcw,
  Search,
  SearchX,
  Sparkles,
  XCircle,
} from "lucide-react";

import {
  docCategories,
  docStatuses,
  initialAdminDocuments,
} from "./adminDocumentsData";
import DocumentReviewModal from "./DocumentReviewModal";
import AdminPagination from "../shared/AdminPagination";
import { exportRowsToCsv } from "../shared/adminHelpers";

const statusStyles = {
  Verified: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
  "Pending Review": "bg-blue-50 text-blue-700 border-blue-200/80",
  "Under Review": "bg-indigo-50 text-indigo-700 border-indigo-200/80",
  "Needs Re-upload": "bg-[#fff5d9] text-[#9a6b00] border-[#f4dc95]",
  Rejected: "bg-rose-50 text-rose-700 border-rose-200/80",
};

const formatBannerStyles = {
  PDF: "bg-[#152728] text-[#ffca43]",
  JPG: "bg-[#1b3a38] text-[#9be7c4]",
  PNG: "bg-[#233246] text-[#a5c8ff]",
};

function DocStatusIcon({ status }) {
  if (status === "Verified") return <CheckCircle2 size={12} />;
  if (status === "Needs Re-upload") return <RefreshCw size={12} />;
  if (status === "Rejected") return <XCircle size={12} />;
  return <Clock3 size={12} />;
}

function FileFormatIcon({ fileType, size = 22 }) {
  if (fileType === "PDF") return <FileText size={size} />;
  return <FileImage size={size} />;
}

export default function AdminDocumentReview() {
  const [documents, setDocuments] = useState(initialAdminDocuments);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [clarityFilter, setClarityFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  const [reviewingDoc, setReviewingDoc] = useState(null);

  const highScorePending = useMemo(
    () =>
      documents.filter(
        (d) =>
          (d.status === "Pending Review" || d.status === "Under Review") &&
          d.aiMatchScore >= 95
      ).length,
    [documents]
  );

  const categoryCounts = useMemo(() => {
    const map = { All: documents.length };
    for (const cat of docCategories) {
      if (cat !== "All") {
        map[cat] = documents.filter((d) => d.category === cat).length;
      }
    }
    return map;
  }, [documents]);

  const statusCounts = useMemo(() => {
    const map = { All: documents.length };
    for (const st of docStatuses) {
      if (st !== "All") {
        map[st] = documents.filter((d) => d.status === st).length;
      }
    }
    return map;
  }, [documents]);

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim();
    return documents.filter((doc) => {
      const matchesCat =
        categoryFilter === "All" || doc.category === categoryFilter;
      const matchesStatus =
        statusFilter === "All" || doc.status === statusFilter;
      const matchesClarity =
        clarityFilter === "All" ||
        (clarityFilter === "high" && doc.aiMatchScore >= 95) ||
        (clarityFilter === "low" && doc.aiMatchScore < 85);
      const matchesSearch =
        query === "" ||
        doc.studentName.toLowerCase().includes(query) ||
        doc.documentName.toLowerCase().includes(query) ||
        doc.applicationId.toLowerCase().includes(query) ||
        doc.fileName.toLowerCase().includes(query);

      return matchesCat && matchesStatus && matchesClarity && matchesSearch;
    });
  }, [documents, search, categoryFilter, statusFilter, clarityFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage, pageSize]);

  const hasActiveFilters =
    search.trim() !== "" ||
    categoryFilter !== "All" ||
    statusFilter !== "All" ||
    clarityFilter !== "All";

  const resetFilters = () => {
    setSearch("");
    setCategoryFilter("All");
    setStatusFilter("All");
    setClarityFilter("All");
    setCurrentPage(1);
  };

  const handleDecision = (id, nextStatus, note) => {
    const target = documents.find((d) => d.id === id);
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === id
          ? {
              ...doc,
              status: nextStatus,
              reviewerNote: note ?? doc.reviewerNote,
            }
          : doc
      )
    );
    toast.success(
      `${target?.documentName || "Document"} (${
        target?.studentName || ""
      }) marked as ${nextStatus}.`
    );
  };

  const handleBatchApprove = () => {
    if (highScorePending === 0) {
      toast("No pending documents with >= 95% AI readability.");
      return;
    }

    setDocuments((prev) =>
      prev.map((doc) =>
        (doc.status === "Pending Review" || doc.status === "Under Review") &&
        doc.aiMatchScore >= 95
          ? {
              ...doc,
              status: "Verified",
              reviewerNote:
                doc.reviewerNote || "Batch verified (>= 95% AI readability).",
            }
          : doc
      )
    );
    toast.success(`Verified ${highScorePending} high-readability documents.`);
  };

  const handleExport = () => {
    if (filtered.length === 0) {
      toast.error("No documents to export.");
      return;
    }

    exportRowsToCsv(
      "scholarpath-document-review.csv",
      [
        "Review ID",
        "Student",
        "Application ID",
        "Scholarship",
        "Document",
        "Category",
        "File",
        "AI Score",
        "Status",
      ],
      filtered.map((d) => [
        d.id,
        d.studentName,
        d.applicationId,
        d.scholarshipName,
        d.documentName,
        d.category,
        d.fileName,
        `${d.aiMatchScore}%`,
        d.status,
      ])
    );
    toast.success(`Exported ${filtered.length} document records.`);
  };

  return (
    <div className="mx-auto max-w-[1500px] space-y-6 pb-8">
      {/* Studio Top Bar + Status Tabs */}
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
                Document Review Studio
              </span>
            </div>
            <h1 className="font-heading text-2xl font-bold text-[#152728]">
              Student Vault Review
            </h1>
            <p className="mt-1 text-xs text-[#697a79]">
              Browse uploaded certificates by folder category, inspect scan
              clarity, and approve verified files.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-2 rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-4 py-2.5 text-xs font-semibold text-[#152728] hover:bg-[#f2f5f2]"
            >
              <Download size={15} />
              Export CSV
            </button>
            <button
              type="button"
              onClick={handleBatchApprove}
              className="inline-flex items-center gap-2 rounded-xl bg-[#ffca43] px-4 py-2.5 text-xs font-bold text-[#152728] transition hover:bg-[#f5b91e]"
            >
              <CheckCheck size={16} />
              Verify 95%+ ({highScorePending})
            </button>
          </div>
        </div>

        {/* Status Tabs with built-in counts */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-[#edf0ed] pt-4">
          {docStatuses.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => {
                setStatusFilter(st);
                setCurrentPage(1);
              }}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                statusFilter === st
                  ? "bg-[#152728] text-[#ffca43] shadow-xs"
                  : "bg-[#f5f7f5] text-[#697a79] hover:bg-[#fff5d9] hover:text-[#152728]"
              }`}
            >
              <span>{st}</span>
              <span
                className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                  statusFilter === st
                    ? "bg-white/15 text-white"
                    : "bg-white text-[#152728]"
                }`}
              >
                {statusCounts[st] || 0}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Folder Rail (Left) + Visual File Grid (Right) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_1fr]">
        {/* Left Folder Sidebar */}
        <aside className="space-y-4 lg:sticky lg:top-[96px] lg:self-start">
          <div className="rounded-2xl border border-[#e6eae7] bg-white p-4">
            <p className="mb-3 px-2 text-[10px] font-bold uppercase tracking-wider text-[#8b9997]">
              Vault Folders
            </p>
            <div className="space-y-1">
              {docCategories.map((cat) => {
                const active = categoryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setCategoryFilter(cat);
                      setCurrentPage(1);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
                      active
                        ? "bg-[#fff7df] text-[#152728]"
                        : "text-[#697a79] hover:bg-[#f7f8f6] hover:text-[#152728]"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Folder
                        size={15}
                        className={
                          active ? "text-[#b58a20]" : "text-[#8b9997]"
                        }
                      />
                      {cat === "All" ? "All Vault Files" : cat}
                    </span>
                    <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-bold text-[#152728] shadow-2xs">
                      {categoryCounts[cat] || 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-[#e6eae7] bg-white p-4">
            <p className="mb-3 px-2 text-[10px] font-bold uppercase tracking-wider text-[#8b9997]">
              AI Readability Filter
            </p>
            <div className="space-y-1.5">
              {[
                { key: "All", label: "All Clarity Levels" },
                { key: "high", label: "High Clarity (95%+)" },
                { key: "low", label: "Needs Check (< 85%)" },
              ].map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => {
                    setClarityFilter(opt.key);
                    setCurrentPage(1);
                  }}
                  className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold transition ${
                    clarityFilter === opt.key
                      ? "bg-[#152728] text-[#ffca43]"
                      : "text-[#697a79] hover:bg-[#f7f8f6] hover:text-[#152728]"
                  }`}
                >
                  <Sparkles size={13} />
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Right File Studio Workspace */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e6eae7] bg-white p-4">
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
                placeholder="Search student, filename, or APP ID..."
                aria-label="Search uploaded files"
                className="h-10 w-full rounded-xl border border-[#e6eae7] bg-[#fafbf9] pl-9 pr-3 text-xs text-[#152728] outline-none focus:border-[#d6ad39]"
              />
            </div>

            <div className="flex items-center gap-2">
              <select
                aria-label="Files per page"
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="h-10 rounded-xl border border-[#e6eae7] bg-[#fafbf9] px-3 text-xs font-semibold text-[#152728]"
              >
                <option value={6}>6 files / page</option>
                <option value={9}>9 files / page</option>
                <option value={12}>12 files / page</option>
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
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#e6eae7] bg-white">
            {paginated.length === 0 ? (
              <div className="px-5 py-16 text-center">
                <SearchX size={28} className="mx-auto text-[#8b9997]" />
                <p className="mt-3 font-heading text-base font-bold text-[#152728]">
                  No files match this folder or filter
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 rounded-full bg-[#152728] px-5 py-2 text-xs font-semibold text-white"
                >
                  Show all files
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 xl:grid-cols-3 sm:p-5">
                {paginated.map((doc) => (
                  <article
                    key={doc.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#e6eae7] bg-white transition hover:-translate-y-0.5 hover:border-[#ffca43] hover:shadow-md"
                  >
                    {/* Simulated Scan Preview Header */}
                    <div
                      className={`flex items-center justify-between px-4 py-3 ${
                        formatBannerStyles[doc.fileType] ||
                        "bg-[#152728] text-[#ffca43]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <FileFormatIcon fileType={doc.fileType} size={20} />
                        <div>
                          <p className="text-xs font-bold leading-none">
                            {doc.fileType} Document
                          </p>
                          <p className="mt-1 text-[10px] opacity-80">
                            {doc.fileSize} • {doc.uploadedOn}
                          </p>
                        </div>
                      </div>

                      <span className="rounded-lg bg-white/15 px-2 py-1 text-[11px] font-bold text-white">
                        AI {doc.aiMatchScore}%
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8b9997]">
                          {doc.category} • {doc.id}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                            statusStyles[doc.status]
                          }`}
                        >
                          <DocStatusIcon status={doc.status} />
                          {doc.status}
                        </span>
                      </div>

                      <h3 className="mt-2 font-heading text-base font-bold text-[#152728]">
                        {doc.documentName}
                      </h3>
                      <p className="mt-0.5 truncate text-xs font-medium text-[#697a79]">
                        {doc.studentName} ({doc.applicationId})
                      </p>
                      <p className="mt-2 truncate rounded-lg bg-[#f7f8f6] px-2.5 py-1.5 font-mono text-[11px] text-[#435451]">
                        {doc.fileName}
                      </p>

                      <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#edf0ed] pt-3.5 mt-4">
                        <button
                          type="button"
                          onClick={() => setReviewingDoc(doc)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#152728] px-3 py-1.5 text-xs font-bold text-[#ffca43] hover:bg-[#203c3d]"
                        >
                          <Eye size={13} />
                          Inspect
                        </button>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleDecision(doc.id, "Verified")}
                            aria-label={`Verify ${doc.documentName}`}
                            title="Verify Document"
                            className="rounded-lg border border-emerald-200 bg-emerald-50 p-1.5 text-emerald-700 hover:bg-emerald-100"
                          >
                            <CheckCircle2 size={15} />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleDecision(
                                doc.id,
                                "Needs Re-upload",
                                "Please upload a clearer scan."
                              )
                            }
                            aria-label={`Request re-upload for ${doc.documentName}`}
                            title="Request Re-upload"
                            className="rounded-lg border border-[#f4dc95] bg-[#fff5d9] p-1.5 text-[#9a6b00] hover:bg-[#ffebb3]"
                          >
                            <RefreshCw size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            <AdminPagination
              currentPage={safePage}
              totalPages={totalPages}
              pageSize={pageSize}
              totalFiltered={filtered.length}
              itemLabel="files"
              onPageChange={setCurrentPage}
              ariaLabel="Document review pagination"
            />
          </div>
        </div>
      </div>

      <DocumentReviewModal
        doc={reviewingDoc}
        onClose={() => setReviewingDoc(null)}
        onDecision={handleDecision}
      />
    </div>
  );
}

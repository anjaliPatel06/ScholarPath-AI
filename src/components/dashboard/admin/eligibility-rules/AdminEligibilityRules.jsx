"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "react-hot-toast";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  FileCheck2,
  FlaskConical,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  SearchX,
  Trash2,
  Users,
  PauseCircle,
} from "lucide-react";

import {
  initialEligibilityRules,
  ruleLevels,
  ruleStatuses,
  studentCategoryOptions,
} from "./eligibilityRulesData";
import {
  RuleDeleteModal,
  RuleDetailsModal,
  RuleFormModal,
} from "./EligibilityRuleModals";
import AdminPagination from "../shared/AdminPagination";
import { categoryBadgeStyles } from "../shared/adminHelpers";

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
  Testing: "bg-[#fff5d9] text-[#9a6b00] border-[#f4dc95]",
  Inactive: "bg-slate-100 text-slate-600 border-slate-200",
};

function RuleStatusIcon({ status }) {
  if (status === "Active") return <CheckCircle2 size={12} />;
  if (status === "Testing") return <FlaskConical size={12} />;
  return <PauseCircle size={12} />;
}

export default function AdminEligibilityRules() {
  const [rules, setRules] = useState(initialEligibilityRules);
  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  // Live always-on AI Sandbox state
  const [simProfile, setSimProfile] = useState({
    educationLevel: "Undergraduate",
    percentage: 82,
    category: "OBC",
    incomeValue: 240000,
    state: "Madhya Pradesh",
  });

  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [viewingItem, setViewingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);

  const matchingRuleIds = useMemo(() => {
    const matched = new Set();
    for (const rule of rules) {
      if (rule.status !== "Active") continue;
      const levelOk = rule.educationLevel === simProfile.educationLevel;
      const pctOk = Number(simProfile.percentage) >= rule.minPercentage;
      const catOk = rule.eligibleCategories.includes(simProfile.category);
      const incOk = Number(simProfile.incomeValue) <= rule.maxIncomeValue;
      const stateOk =
        rule.states.includes("All India") ||
        rule.states.includes(simProfile.state);
      if (levelOk && pctOk && catOk && incOk && stateOk) {
        matched.add(rule.id);
      }
    }
    return matched;
  }, [rules, simProfile]);

  const hasActiveFilters =
    search.trim() !== "" || levelFilter !== "All" || statusFilter !== "All";

  const filteredRules = useMemo(() => {
    const query = search.toLowerCase().trim();
    return rules.filter((item) => {
      const matchesLvl =
        levelFilter === "All" || item.educationLevel === levelFilter;
      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;
      const matchesSearch =
        query === "" ||
        item.ruleName.toLowerCase().includes(query) ||
        item.scholarshipName.toLowerCase().includes(query) ||
        item.id.toLowerCase().includes(query) ||
        item.eligibleCategories.some((c) => c.toLowerCase().includes(query));
      return matchesLvl && matchesStatus && matchesSearch;
    });
  }, [rules, search, levelFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredRules.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredRules.slice(start, start + pageSize);
  }, [filteredRules, safePage, pageSize]);

  const resetFilters = () => {
    setSearch("");
    setLevelFilter("All");
    setStatusFilter("All");
    setCurrentPage(1);
  };

  const handleSave = (payload) => {
    const today = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    if (editingItem) {
      setRules((prev) =>
        prev.map((item) =>
          item.id === editingItem.id
            ? { ...item, ...payload, updatedAt: today }
            : item
        )
      );
      toast.success(`Updated rule "${payload.ruleName}".`);
    } else {
      const nextNum = rules.length + 1;
      setRules((prev) => [
        {
          ...payload,
          id: `RUL-2026-${String(nextNum).padStart(3, "0")}`,
          matchedStudents: 0,
          updatedAt: today,
        },
        ...prev,
      ]);
      setCurrentPage(1);
      toast.success(`Created rule "${payload.ruleName}".`);
    }

    setFormOpen(false);
    setEditingItem(null);
  };

  const handleCycleStatus = (id) => {
    const order = ["Active", "Testing", "Inactive"];
    let nextStatus = "Active";
    setRules((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        nextStatus = order[(order.indexOf(item.status) + 1) % order.length];
        return { ...item, status: nextStatus };
      })
    );
    toast.success(`Rule status changed to ${nextStatus}.`);
  };

  const handleDelete = (id) => {
    const target = rules.find((item) => item.id === id);
    setRules((prev) => prev.filter((item) => item.id !== id));
    setDeletingItem(null);
    toast.success(target ? `Deleted "${target.ruleName}".` : "Rule deleted.");
  };

  return (
    <div className="mx-auto max-w-[1500px] space-y-6 pb-8">
      {/* Compact Header Bar */}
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
              Eligibility Engine
            </span>
          </div>

          <h1 className="font-heading text-2xl font-bold text-[#152728]">
            Eligibility Rules Workbench
          </h1>
          <p className="mt-1 text-xs text-[#697a79]">
            Configure IF-THEN matching criteria and test student profiles live
            in the simulator panel.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingItem(null);
            setFormOpen(true);
          }}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#ffca43] px-4 py-2.5 text-xs font-bold text-[#152728] transition hover:bg-[#f5b91e]"
        >
          <Plus size={16} />
          Create Rule
        </button>
      </section>

      {/* 2-Column Logic Workbench: Rule Cards (Left) + Live AI Sandbox (Right) */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_380px]">
        {/* Left: Rule Logic Cards */}
        <div className="space-y-4">
          {/* Inline Filter Strip */}
          <div className="flex flex-col gap-3 rounded-2xl border border-[#e6eae7] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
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
                placeholder="Search rule, scholarship, or OBC/SC/EWS..."
                aria-label="Search eligibility rules"
                className="h-10 w-full rounded-xl border border-[#e6eae7] bg-[#fafbf9] pl-9 pr-3 text-xs text-[#152728] outline-none focus:border-[#d6ad39]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Filter by education level"
                value={levelFilter}
                onChange={(e) => {
                  setLevelFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="h-10 rounded-xl border border-[#e6eae7] bg-[#fafbf9] px-3 text-xs font-semibold text-[#152728]"
              >
                {ruleLevels.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl === "All" ? "All Levels" : lvl}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by rule status"
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="h-10 rounded-xl border border-[#e6eae7] bg-[#fafbf9] px-3 text-xs font-semibold text-[#152728]"
              >
                {ruleStatuses.map((st) => (
                  <option key={st} value={st}>
                    {st === "All" ? "All Statuses" : st}
                  </option>
                ))}
              </select>

              <select
                aria-label="Rules per page"
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="h-10 rounded-xl border border-[#e6eae7] bg-[#fafbf9] px-2.5 text-xs font-semibold text-[#152728]"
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
          </div>

          {/* Visual IF-THEN Rule Cards */}
          <div className="overflow-hidden rounded-2xl border border-[#e6eae7] bg-white">
            {paginated.length === 0 ? (
              <div className="px-5 py-16 text-center">
                <SearchX size={28} className="mx-auto text-[#8b9997]" />
                <p className="mt-3 font-heading text-base font-bold text-[#152728]">
                  No eligibility rules found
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
                {paginated.map((rule) => {
                  const isLiveMatch = matchingRuleIds.has(rule.id);

                  return (
                    <article
                      key={rule.id}
                      className={`p-5 transition ${
                        isLiveMatch
                          ? "bg-[#fffdf5] ring-1 ring-inset ring-[#ffca43]/60"
                          : "hover:bg-[#fbfcfa]"
                      }`}
                    >
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] font-bold text-[#8b9997]">
                              {rule.id}
                            </span>
                            <span
                              className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                                categoryBadgeStyles[rule.category]
                              }`}
                            >
                              {rule.category}
                            </span>
                            <span className="rounded-full bg-[#f3f5f2] px-2 py-0.5 text-[10px] font-semibold text-[#435451]">
                              {rule.strictness}
                            </span>
                            {isLiveMatch && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#ffca43] px-2.5 py-0.5 text-[10px] font-bold text-[#152728]">
                                <CheckCircle2 size={11} />
                                Matches Sandbox
                              </span>
                            )}
                          </div>

                          <h3 className="mt-2 font-heading text-base font-bold text-[#152728]">
                            {rule.ruleName}
                          </h3>
                          <p className="mt-0.5 text-xs font-medium text-[#697a79]">
                            Target Scholarship:{" "}
                            <span className="font-semibold text-[#152728]">
                              {rule.scholarshipName}
                            </span>
                          </p>
                        </div>

                        <div className="flex items-center gap-2 self-start">
                          <button
                            type="button"
                            onClick={() => handleCycleStatus(rule.id)}
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                              statusStyles[rule.status]
                            }`}
                          >
                            <RuleStatusIcon status={rule.status} />
                            {rule.status}
                          </button>
                        </div>
                      </div>

                      {/* Visual Logic Block */}
                      <div className="mt-3.5 flex flex-wrap items-center gap-2 rounded-xl border border-[#e6eae7] bg-[#f8f9f7] p-3 text-xs">
                        <span className="rounded-md bg-[#152728] px-2 py-0.5 font-mono text-[10px] font-bold text-[#ffca43]">
                          IF
                        </span>
                        <span className="rounded-lg bg-white px-2.5 py-1 font-semibold text-[#152728] shadow-2xs">
                          Level = {rule.educationLevel}
                        </span>
                        <span className="font-mono text-[10px] font-bold text-[#8b9997]">
                          AND
                        </span>
                        <span className="rounded-lg bg-white px-2.5 py-1 font-semibold text-[#152728] shadow-2xs">
                          Marks ≥ {rule.minPercentage}%
                        </span>
                        <span className="font-mono text-[10px] font-bold text-[#8b9997]">
                          AND
                        </span>
                        <span className="rounded-lg bg-white px-2.5 py-1 font-semibold text-[#152728] shadow-2xs">
                          Income ≤ {rule.maxIncome}
                        </span>
                        <span className="font-mono text-[10px] font-bold text-[#8b9997]">
                          IN
                        </span>
                        <span className="rounded-lg bg-white px-2.5 py-1 font-medium text-[#435451] shadow-2xs">
                          {rule.eligibleCategories.join(" / ")}
                        </span>
                      </div>

                      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-3 text-xs text-[#697a79]">
                          <span className="inline-flex items-center gap-1 font-semibold text-[#152728]">
                            <Users size={13} className="text-[#a47a13]" />
                            {rule.matchedStudents.toLocaleString("en-IN")}{" "}
                            matched
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <FileCheck2 size={13} className="text-[#8b9997]" />
                            {rule.requiredDocs.length} docs required
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setViewingItem(rule)}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#e6eae7] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#152728] hover:bg-[#f2f5f2]"
                          >
                            <Eye size={13} />
                            Inspect
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingItem(rule);
                              setFormOpen(true);
                            }}
                            aria-label={`Edit ${rule.ruleName}`}
                            className="rounded-lg border border-[#e6eae7] bg-white p-1.5 text-[#697a79] hover:bg-[#fff5d9] hover:text-[#152728]"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeletingItem(rule)}
                            aria-label={`Delete ${rule.ruleName}`}
                            className="rounded-lg border border-[#e6eae7] bg-white p-1.5 text-[#697a79] hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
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
              totalFiltered={filteredRules.length}
              itemLabel="rules"
              onPageChange={setCurrentPage}
              ariaLabel="Eligibility rules pagination"
            />
          </div>
        </div>

        {/* Right Sticky Panel: Always-On Live AI Eligibility Sandbox */}
        <aside className="xl:sticky xl:top-[96px] xl:self-start">
          <div className="rounded-2xl bg-gradient-to-br from-[#152728] via-[#102227] to-[#0f2028] p-5 text-white shadow-xl shadow-[#152728]/10 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ffca43] text-[#152728]">
                  <FlaskConical size={18} />
                </div>
                <div>
                  <h2 className="font-heading text-sm font-bold">
                    Live Rule Sandbox
                  </h2>
                  <p className="text-[11px] text-white/60">
                    Test student profile in real time
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-[#ffca43]/15 px-3 py-1 text-xs font-bold text-[#ffca43]">
                {matchingRuleIds.size} Match
              </span>
            </div>

            <div className="mt-5 space-y-3.5">
              <div>
                <label
                  htmlFor="sb-level"
                  className="mb-1 block text-[11px] font-semibold text-white/75"
                >
                  Education Level
                </label>
                <select
                  id="sb-level"
                  value={simProfile.educationLevel}
                  onChange={(e) =>
                    setSimProfile({
                      ...simProfile,
                      educationLevel: e.target.value,
                    })
                  }
                  className="h-10 w-full rounded-xl border border-white/15 bg-white/[0.08] px-3 text-xs font-semibold text-white outline-none focus:border-[#ffca43]"
                >
                  <option value="Undergraduate" className="text-[#152728]">
                    Undergraduate
                  </option>
                  <option value="Postgraduate" className="text-[#152728]">
                    Postgraduate
                  </option>
                  <option value="Doctoral" className="text-[#152728]">
                    Doctoral
                  </option>
                  <option value="Diploma / ITI" className="text-[#152728]">
                    Diploma / ITI
                  </option>
                </select>
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between text-[11px]">
                  <label
                    htmlFor="sb-pct"
                    className="font-semibold text-white/75"
                  >
                    Academic Marks
                  </label>
                  <span className="font-bold text-[#ffca43]">
                    {simProfile.percentage}%
                  </span>
                </div>
                <input
                  id="sb-pct"
                  type="range"
                  min="40"
                  max="100"
                  value={simProfile.percentage}
                  onChange={(e) =>
                    setSimProfile({
                      ...simProfile,
                      percentage: Number(e.target.value),
                    })
                  }
                  className="w-full accent-[#ffca43]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="sb-cat"
                    className="mb-1 block text-[11px] font-semibold text-white/75"
                  >
                    Category
                  </label>
                  <select
                    id="sb-cat"
                    value={simProfile.category}
                    onChange={(e) =>
                      setSimProfile({ ...simProfile, category: e.target.value })
                    }
                    className="h-10 w-full rounded-xl border border-white/15 bg-white/[0.08] px-3 text-xs font-semibold text-white outline-none focus:border-[#ffca43]"
                  >
                    {studentCategoryOptions.map((cat) => (
                      <option key={cat} value={cat} className="text-[#152728]">
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="sb-income"
                    className="mb-1 block text-[11px] font-semibold text-white/75"
                  >
                    Family Income
                  </label>
                  <select
                    id="sb-income"
                    value={simProfile.incomeValue}
                    onChange={(e) =>
                      setSimProfile({
                        ...simProfile,
                        incomeValue: Number(e.target.value),
                      })
                    }
                    className="h-10 w-full rounded-xl border border-white/15 bg-white/[0.08] px-2.5 text-xs font-semibold text-white outline-none focus:border-[#ffca43]"
                  >
                    <option value={90000} className="text-[#152728]">
                      Below ₹1L
                    </option>
                    <option value={240000} className="text-[#152728]">
                      ₹1–2.5L
                    </option>
                    <option value={420000} className="text-[#152728]">
                      ₹2.5–5L
                    </option>
                    <option value={750000} className="text-[#152728]">
                      ₹5–8L
                    </option>
                    <option value={950000} className="text-[#152728]">
                      Above ₹8L
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="sb-state"
                  className="mb-1 block text-[11px] font-semibold text-white/75"
                >
                  Domicile State
                </label>
                <select
                  id="sb-state"
                  value={simProfile.state}
                  onChange={(e) =>
                    setSimProfile({ ...simProfile, state: e.target.value })
                  }
                  className="h-10 w-full rounded-xl border border-white/15 bg-white/[0.08] px-3 text-xs font-semibold text-white outline-none focus:border-[#ffca43]"
                >
                  <option value="Madhya Pradesh" className="text-[#152728]">
                    Madhya Pradesh
                  </option>
                  <option value="Maharashtra" className="text-[#152728]">
                    Maharashtra
                  </option>
                  <option value="Rajasthan" className="text-[#152728]">
                    Rajasthan
                  </option>
                  <option value="Uttar Pradesh" className="text-[#152728]">
                    Uttar Pradesh
                  </option>
                  <option value="Other" className="text-[#152728]">
                    Other
                  </option>
                </select>
              </div>
            </div>

            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-[#ffca43]">
                <ClipboardCheck size={14} />
                Qualifying Scholarships ({matchingRuleIds.size})
              </p>

              <div className="max-h-48 space-y-2 overflow-y-auto pr-1">
                {rules
                  .filter((r) => matchingRuleIds.has(r.id))
                  .map((r) => (
                    <div
                      key={r.id}
                      className="rounded-xl bg-white/[0.07] px-3 py-2.5 text-xs"
                    >
                      <p className="font-bold text-white">
                        {r.scholarshipName}
                      </p>
                      <p className="mt-0.5 text-[11px] text-white/60">
                        {r.ruleName} • {r.minPercentage}%+
                      </p>
                    </div>
                  ))}
                {matchingRuleIds.size === 0 && (
                  <p className="rounded-xl bg-white/[0.05] p-3 text-xs text-white/60">
                    No active rules match this combination.
                  </p>
                )}
              </div>
            </div>
          </div>
        </aside>
      </div>

      <RuleFormModal
        isOpen={formOpen}
        initialData={editingItem}
        onClose={() => {
          setFormOpen(false);
          setEditingItem(null);
        }}
        onSave={handleSave}
      />

      <RuleDetailsModal
        rule={viewingItem}
        onClose={() => setViewingItem(null)}
        onEdit={(item) => {
          setViewingItem(null);
          setEditingItem(item);
          setFormOpen(true);
        }}
      />

      <RuleDeleteModal
        rule={deletingItem}
        onClose={() => setDeletingItem(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}

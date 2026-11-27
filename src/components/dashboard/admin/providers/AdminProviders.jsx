"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "react-hot-toast";
import {
  ArrowLeft,
  BadgeCheck,
  CheckCircle2,
  Clock3,
  Download,
  Eye,
  LayoutGrid,
  LayoutList,
  MapPin,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  SearchX,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Trophy,
} from "lucide-react";

import {
  initialProviders,
  providerStatuses,
  providerTypes,
} from "./providersData";
import {
  ProviderDeleteModal,
  ProviderDetailsModal,
  ProviderFormModal,
} from "./ProviderModals";
import AdminPagination from "../shared/AdminPagination";
import {
  categoryBadgeStyles,
  exportRowsToCsv,
  OrgTypeIcon,
  SortHeaderButton,
} from "../shared/adminHelpers";

const collator = new Intl.Collator(undefined, {
  numeric: true,
  sensitivity: "base",
});

const statusStyles = {
  Verified: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
  "Pending Review": "bg-[#fff5d9] text-[#9a6b00] border-[#f4dc95]",
  Suspended: "bg-rose-50 text-rose-700 border-rose-200/80",
};

const typeAccentBar = {
  Government: "border-t-[#355f96]",
  Private: "border-t-[#6d4cb6]",
  NGO: "border-t-[#278653]",
  CSR: "border-t-[#ffca43]",
};

function ProviderStatusIcon({ status }) {
  if (status === "Verified") return <CheckCircle2 size={12} />;
  if (status === "Pending Review") return <Clock3 size={12} />;
  return <ShieldAlert size={12} />;
}

export default function AdminProviders() {
  const [providers, setProviders] = useState(initialProviders);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [sortConfig, setSortConfig] = useState(null);
  const [sortAnnouncement, setSortAnnouncement] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [viewingItem, setViewingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);

  const topFundedProviders = useMemo(() => {
    return [...providers]
      .sort((a, b) => b.totalFundingValue - a.totalFundingValue)
      .slice(0, 4);
  }, [providers]);

  const maxFunding = useMemo(
    () => Math.max(1, ...providers.map((p) => p.totalFundingValue)),
    [providers]
  );

  const pendingOnboarding = useMemo(
    () => providers.filter((p) => p.status === "Pending Review"),
    [providers]
  );

  const verifiedCount = useMemo(
    () => providers.filter((p) => p.status === "Verified").length,
    [providers]
  );

  const hasActiveFilters =
    search.trim() !== "" ||
    typeFilter !== "All" ||
    statusFilter !== "All" ||
    sortBy !== "default" ||
    sortConfig !== null;

  const filteredAndSorted = useMemo(() => {
    const query = search.toLowerCase().trim();

    const filtered = providers.filter((item) => {
      const matchesType = typeFilter === "All" || item.type === typeFilter;
      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;
      const matchesSearch =
        query === "" ||
        item.name.toLowerCase().includes(query) ||
        item.id.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.contactPerson.toLowerCase().includes(query);

      return matchesType && matchesStatus && matchesSearch;
    });

    const result = [...filtered];

    if (sortConfig) {
      const factor = sortConfig.direction === "ascending" ? 1 : -1;
      result.sort((a, b) => {
        if (sortConfig.key === "scholarships") {
          return factor * (a.activeScholarships - b.activeScholarships);
        }
        if (sortConfig.key === "funding") {
          return factor * (a.totalFundingValue - b.totalFundingValue);
        }
        if (sortConfig.key === "trustScore") {
          return factor * (a.trustScore - b.trustScore);
        }
        return factor * collator.compare(a.name, b.name);
      });
      return result;
    }

    if (sortBy === "funding-desc") {
      result.sort((a, b) => b.totalFundingValue - a.totalFundingValue);
    } else if (sortBy === "programs-desc") {
      result.sort((a, b) => b.activeScholarships - a.activeScholarships);
    } else if (sortBy === "trust-desc") {
      result.sort((a, b) => b.trustScore - a.trustScore);
    } else if (sortBy === "name-asc") {
      result.sort((a, b) => collator.compare(a.name, b.name));
    }

    return result;
  }, [providers, search, typeFilter, statusFilter, sortBy, sortConfig]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAndSorted.length / pageSize)
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginated = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredAndSorted.slice(start, start + pageSize);
  }, [filteredAndSorted, safePage, pageSize]);

  const handleColumnSort = (key) => {
    const nextDirection =
      sortConfig?.key === key && sortConfig.direction === "ascending"
        ? "descending"
        : "ascending";
    setSortConfig({ key, direction: nextDirection });
    setSortBy("default");
    setCurrentPage(1);
    setSortAnnouncement(
      `Sorted by ${key}, ${nextDirection}, ${filteredAndSorted.length} providers`
    );
  };

  const resetFilters = () => {
    setSearch("");
    setTypeFilter("All");
    setStatusFilter("All");
    setSortBy("default");
    setSortConfig(null);
    setCurrentPage(1);
  };

  const handleSave = (payload) => {
    const today = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    if (editingItem) {
      setProviders((prev) =>
        prev.map((item) =>
          item.id === editingItem.id ? { ...item, ...payload } : item
        )
      );
      toast.success(`Updated provider "${payload.name}".`);
    } else {
      const nextNum = providers.length + 1;
      setProviders((prev) => [
        {
          ...payload,
          id: `PRV-2026-${String(nextNum).padStart(3, "0")}`,
          joinedAt: today,
        },
        ...prev,
      ]);
      setCurrentPage(1);
      toast.success(`Onboarded "${payload.name}".`);
    }

    setFormOpen(false);
    setEditingItem(null);
  };

  const handleVerifyProvider = (id) => {
    const target = providers.find((p) => p.id === id);
    setProviders((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: "Verified", trustScore: Math.max(p.trustScore, 92) }
          : p
      )
    );
    toast.success(`Verified "${target?.name || "provider"}".`);
  };

  const handleCycleStatus = (id) => {
    const order = ["Verified", "Pending Review", "Suspended"];
    let nextStatus = "Verified";
    setProviders((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        nextStatus = order[(order.indexOf(item.status) + 1) % order.length];
        return { ...item, status: nextStatus };
      })
    );
    toast.success(`Provider status set to ${nextStatus}.`);
  };

  const handleDelete = (id) => {
    const target = providers.find((item) => item.id === id);
    setProviders((prev) => prev.filter((item) => item.id !== id));
    setDeletingItem(null);
    toast.success(target ? `Removed "${target.name}".` : "Provider removed.");
  };

  const handleExport = () => {
    if (filteredAndSorted.length === 0) {
      toast.error("No providers to export.");
      return;
    }

    exportRowsToCsv(
      "scholarpath-admin-providers.csv",
      [
        "ID",
        "Name",
        "Type",
        "Contact Person",
        "Email",
        "Location",
        "Active Scholarships",
        "Total Funding",
        "Trust Score",
        "Status",
      ],
      filteredAndSorted.map((p) => [
        p.id,
        p.name,
        p.type,
        p.contactPerson,
        p.email,
        p.location,
        p.activeScholarships,
        p.totalFunding,
        `${p.trustScore}%`,
        p.status,
      ])
    );
    toast.success(`Exported ${filteredAndSorted.length} providers.`);
  };

  return (
    <div className="mx-auto max-w-[1500px] space-y-6 pb-8">
      {/* Clean Light Editorial Header (Distinct from Hero Banners) */}
      <section className="flex flex-col justify-between gap-5 rounded-2xl border border-[#e6eae7] bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:p-6">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
            <Link
              href="/dashboard/admin"
              className="inline-flex items-center gap-1 text-[#697a79] transition hover:text-[#152728]"
            >
              <ArrowLeft size={13} />
              Admin Overview
            </Link>
            <span className="text-[#c5ceca]">/</span>
            <span className="font-semibold text-[#a47a13]">
              Partner Ecosystem
            </span>
          </div>

          <h1 className="font-heading text-2xl font-bold text-[#152728] sm:text-3xl">
            Scholarship Providers
          </h1>
          <p className="mt-1 text-sm text-[#697a79]">
            {verifiedCount} verified partners managing{" "}
            {providers.reduce((s, p) => s + p.activeScholarships, 0)} live
            scholarship programs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-4 py-2.5 text-xs font-semibold text-[#152728] transition hover:border-[#152728]/30 hover:bg-[#f2f5f2]"
          >
            <Download size={15} />
            Export CSV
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
            Onboard Provider
          </button>
        </div>
      </section>

      {/* Asymmetric 2-Column Workspace: Directory (Left) + Funding Leaderboard & Onboarding Rail (Right) */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_340px]">
        {/* Left Workspace */}
        <div className="space-y-5">
          {/* Filter Bar */}
          <div className="rounded-2xl border border-[#e6eae7] bg-white p-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full lg:max-w-sm">
                <Search
                  size={17}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8a9995]"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search partner, city, or officer..."
                  aria-label="Search providers"
                  className="h-10 w-full rounded-xl border border-[#e6eae7] bg-[#fafbf9] pl-10 pr-4 text-xs text-[#152728] outline-none focus:border-[#d6ad39]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {providerTypes.map((type) => (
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
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#edf0ed] pt-3">
              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Filter by provider status"
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="h-9 rounded-lg border border-[#e6eae7] bg-[#fafbf9] px-2.5 text-xs font-semibold text-[#152728] outline-none"
                >
                  {providerStatuses.map((st) => (
                    <option key={st} value={st}>
                      {st === "All" ? "All Statuses" : st}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Sort providers"
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setSortConfig(null);
                    setCurrentPage(1);
                  }}
                  className="h-9 rounded-lg border border-[#e6eae7] bg-[#fafbf9] px-2.5 text-xs font-semibold text-[#152728] outline-none"
                >
                  <option value="default">Default Order</option>
                  <option value="funding-desc">Highest Funding</option>
                  <option value="programs-desc">Most Programs</option>
                  <option value="trust-desc">Highest Trust</option>
                  <option value="name-asc">Name A–Z</option>
                </select>

                <select
                  aria-label="Providers per page"
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="h-9 rounded-lg border border-[#e6eae7] bg-[#fafbf9] px-2.5 text-xs font-semibold text-[#152728] outline-none"
                >
                  <option value={6}>6 / page</option>
                  <option value={10}>10 / page</option>
                  <option value={15}>15 / page</option>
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

              <div className="inline-flex rounded-lg border border-[#e6eae7] bg-[#f7f8f6] p-0.5">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-pressed={viewMode === "grid"}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
                    viewMode === "grid"
                      ? "bg-white text-[#152728] shadow-xs"
                      : "text-[#697a79]"
                  }`}
                >
                  <LayoutGrid size={13} />
                  Cards
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("table")}
                  aria-pressed={viewMode === "table"}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
                    viewMode === "table"
                      ? "bg-white text-[#152728] shadow-xs"
                      : "text-[#697a79]"
                  }`}
                >
                  <LayoutList size={13} />
                  Table
                </button>
              </div>
            </div>
          </div>

          {/* Partner Cards or Table */}
          <div className="overflow-hidden rounded-2xl border border-[#e6eae7] bg-white">
            <p
              className="absolute h-px w-px overflow-hidden whitespace-nowrap [clip-path:inset(50%)]"
              role="status"
            >
              {sortAnnouncement}
            </p>

            {paginated.length === 0 ? (
              <div className="px-5 py-16 text-center">
                <SearchX size={28} className="mx-auto text-[#8b9997]" />
                <p className="mt-3 font-heading text-base font-bold text-[#152728]">
                  No providers match your filters
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 rounded-full bg-[#152728] px-5 py-2 text-xs font-semibold text-white"
                >
                  Reset filters
                </button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-5">
                {paginated.map((provider) => (
                  <article
                    key={provider.id}
                    className={`group flex flex-col rounded-2xl border border-[#e6eae7] border-t-4 ${
                      typeAccentBar[provider.type] || "border-t-[#152728]"
                    } bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f4f6f4] text-[#152728]">
                          <OrgTypeIcon type={provider.type} size={19} />
                        </div>
                        <div>
                          <span
                            className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                              categoryBadgeStyles[provider.type]
                            }`}
                          >
                            {provider.type}
                          </span>
                          <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[#8b9997]">
                            <MapPin size={11} />
                            {provider.location}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCycleStatus(provider.id)}
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-semibold ${
                          statusStyles[provider.status]
                        }`}
                      >
                        <ProviderStatusIcon status={provider.status} />
                        {provider.status}
                      </button>
                    </div>

                    <h3 className="mt-3.5 flex items-center gap-1.5 font-heading text-base font-bold text-[#152728]">
                      <span className="truncate">{provider.name}</span>
                      {provider.status === "Verified" && (
                        <BadgeCheck
                          size={15}
                          className="shrink-0 text-emerald-600"
                        />
                      )}
                    </h3>

                    <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#697a79]">
                      {provider.description}
                    </p>

                    <div className="mt-4 flex items-center justify-between rounded-xl bg-[#f7f8f6] px-3.5 py-2.5 text-xs">
                      <div>
                        <span className="text-[10px] text-[#8b9997]">
                          Funding
                        </span>
                        <p className="font-heading font-bold text-[#152728]">
                          {provider.totalFunding}
                        </p>
                      </div>
                      <div className="text-center">
                        <span className="text-[10px] text-[#8b9997]">
                          Programs
                        </span>
                        <p className="font-heading font-bold text-[#152728]">
                          {provider.activeScholarships}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-[#8b9997]">
                          Trust
                        </span>
                        <p className="font-heading font-bold text-[#278653]">
                          {provider.trustScore}%
                        </p>
                      </div>
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-[#edf0ed] pt-3.5 mt-4">
                      <span className="truncate text-[11px] text-[#8b9997]">
                        Nodal: {provider.contactPerson}
                      </span>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setViewingItem(provider)}
                          aria-label={`Inspect ${provider.name}`}
                          className="rounded-lg p-1.5 text-[#697a79] hover:bg-[#f2f5f2] hover:text-[#152728]"
                        >
                          <Eye size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingItem(provider);
                            setFormOpen(true);
                          }}
                          aria-label={`Edit ${provider.name}`}
                          className="rounded-lg p-1.5 text-[#697a79] hover:bg-[#fff5d9] hover:text-[#152728]"
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingItem(provider)}
                          aria-label={`Delete ${provider.name}`}
                          className="rounded-lg p-1.5 text-[#697a79] hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div
                tabIndex={0}
                role="region"
                aria-label="Scholarship providers table"
                className="overflow-x-auto"
              >
                <table className="w-full min-w-[740px] border-separate border-spacing-0 text-left">
                  <thead className="bg-[#f8f9f7]">
                    <tr>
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
                          label="Provider"
                          columnKey="name"
                          sortConfig={sortConfig}
                          onColumnSort={handleColumnSort}
                        />
                      </th>
                      <th
                        scope="col"
                        aria-sort={
                          sortConfig?.key === "scholarships"
                            ? sortConfig.direction
                            : undefined
                        }
                        className="border-b border-[#edf0ed] p-0"
                      >
                        <SortHeaderButton
                          label="Programs"
                          columnKey="scholarships"
                          sortConfig={sortConfig}
                          onColumnSort={handleColumnSort}
                        />
                      </th>
                      <th
                        scope="col"
                        aria-sort={
                          sortConfig?.key === "funding"
                            ? sortConfig.direction
                            : undefined
                        }
                        className="border-b border-[#edf0ed] p-0"
                      >
                        <SortHeaderButton
                          label="Funding"
                          columnKey="funding"
                          sortConfig={sortConfig}
                          onColumnSort={handleColumnSort}
                        />
                      </th>
                      <th
                        scope="col"
                        aria-sort={
                          sortConfig?.key === "trustScore"
                            ? sortConfig.direction
                            : undefined
                        }
                        className="border-b border-[#edf0ed] p-0"
                      >
                        <SortHeaderButton
                          label="Trust"
                          columnKey="trustScore"
                          sortConfig={sortConfig}
                          onColumnSort={handleColumnSort}
                        />
                      </th>
                      <th
                        scope="col"
                        className="border-b border-[#edf0ed] px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-[#697a79]"
                      >
                        Status
                      </th>
                      <th
                        scope="col"
                        className="border-b border-[#edf0ed] px-4 py-3 text-right text-[11px] font-semibold uppercase tracking-wider text-[#697a79]"
                      >
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginated.map((provider) => (
                      <tr
                        key={provider.id}
                        className="transition hover:bg-[#fbfcfa]"
                      >
                        <td className="border-b border-[#edf0ed] px-4 py-3.5">
                          <button
                            type="button"
                            onClick={() => setViewingItem(provider)}
                            className="text-left text-sm font-bold text-[#152728] hover:text-[#9a761d]"
                          >
                            {provider.name}
                          </button>
                          <p className="text-xs text-[#697a79]">
                            {provider.type} • {provider.location}
                          </p>
                        </td>
                        <td className="border-b border-[#edf0ed] px-4 py-3.5 text-xs font-bold text-[#152728]">
                          {provider.activeScholarships}
                        </td>
                        <td className="border-b border-[#edf0ed] px-4 py-3.5 text-xs font-bold text-[#152728]">
                          {provider.totalFunding}
                        </td>
                        <td className="border-b border-[#edf0ed] px-4 py-3.5 text-xs font-bold text-emerald-700">
                          {provider.trustScore}%
                        </td>
                        <td className="border-b border-[#edf0ed] px-4 py-3.5">
                          <button
                            type="button"
                            onClick={() => handleCycleStatus(provider.id)}
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-semibold ${
                              statusStyles[provider.status]
                            }`}
                          >
                            <ProviderStatusIcon status={provider.status} />
                            {provider.status}
                          </button>
                        </td>
                        <td className="border-b border-[#edf0ed] px-4 py-3.5 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => setViewingItem(provider)}
                              aria-label={`Inspect ${provider.name}`}
                              className="rounded-lg p-1.5 text-[#697a79] hover:bg-[#f2f5f2]"
                            >
                              <Eye size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingItem(provider);
                                setFormOpen(true);
                              }}
                              aria-label={`Edit ${provider.name}`}
                              className="rounded-lg p-1.5 text-[#697a79] hover:bg-[#fff5d9]"
                            >
                              <Pencil size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeletingItem(provider)}
                              aria-label={`Delete ${provider.name}`}
                              className="rounded-lg p-1.5 text-[#697a79] hover:bg-rose-50 hover:text-rose-600"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <AdminPagination
              currentPage={safePage}
              totalPages={totalPages}
              pageSize={pageSize}
              totalFiltered={filteredAndSorted.length}
              itemLabel="providers"
              onPageChange={setCurrentPage}
              ariaLabel="Provider directory pagination"
            />
          </div>
        </div>

        {/* Right Sticky Rail: Funding Leaderboard + Pending Onboarding */}
        <aside className="space-y-5 xl:sticky xl:top-[96px] xl:self-start">
          {/* Dark Funding Leaderboard Card */}
          <div className="rounded-2xl bg-gradient-to-br from-[#152728] via-[#102227] to-[#0f2028] p-5 text-white shadow-lg shadow-[#152728]/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Trophy size={16} className="text-[#ffca43]" />
                <h2 className="font-heading text-sm font-bold">
                  Top Funding Partners
                </h2>
              </div>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#ffca43]">
                Live Corpus
              </span>
            </div>

            <div className="mt-4 space-y-3.5">
              {topFundedProviders.map((p, idx) => {
                const pct = Math.round((p.totalFundingValue / maxFunding) * 100);
                return (
                  <div key={p.id} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="truncate font-semibold text-white/90">
                        {idx + 1}. {p.name}
                      </span>
                      <span className="shrink-0 font-bold text-[#ffca43]">
                        {p.totalFunding}
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-[#ffca43]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pending Onboarding Queue */}
          <div className="rounded-2xl border border-[#e6eae7] bg-white p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-[#a47a13]" />
                <h2 className="font-heading text-sm font-bold text-[#152728]">
                  Onboarding Queue
                </h2>
              </div>
              <span className="rounded-full bg-[#fff5d9] px-2.5 py-0.5 text-[11px] font-bold text-[#9a6b00]">
                {pendingOnboarding.length}
              </span>
            </div>

            {pendingOnboarding.length === 0 ? (
              <p className="mt-4 rounded-xl bg-[#f7f8f6] p-4 text-center text-xs text-[#697a79]">
                All partner KYC reviews are up to date.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {pendingOnboarding.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-xl border border-[#e6eae7] bg-[#fafcfb] p-3.5"
                  >
                    <p className="text-xs font-bold text-[#152728]">{p.name}</p>
                    <p className="mt-0.5 text-[11px] text-[#697a79]">
                      {p.contactPerson} • Trust {p.trustScore}%
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleVerifyProvider(p.id)}
                        className="flex-1 rounded-lg bg-[#152728] py-1.5 text-[11px] font-bold text-[#ffca43] transition hover:bg-[#203c3d]"
                      >
                        Approve Partner
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewingItem(p)}
                        className="rounded-lg border border-[#e6eae7] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#697a79] hover:text-[#152728]"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>

      <ProviderFormModal
        isOpen={formOpen}
        initialData={editingItem}
        onClose={() => {
          setFormOpen(false);
          setEditingItem(null);
        }}
        onSave={handleSave}
      />

      <ProviderDetailsModal
        provider={viewingItem}
        onClose={() => setViewingItem(null)}
        onEdit={(item) => {
          setViewingItem(null);
          setEditingItem(item);
          setFormOpen(true);
        }}
      />

      <ProviderDeleteModal
        provider={deletingItem}
        onClose={() => setDeletingItem(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}

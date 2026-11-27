"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { toast } from "react-hot-toast";
import { Star } from "lucide-react";

import { initialAdminScholarships } from "./adminScholarshipsData";
import AdminScholarshipsHeader from "./AdminScholarshipsHeader";
import AdminScholarshipToolbar from "./AdminScholarshipToolbar";
import AdminScholarshipList from "./AdminScholarshipList";
import ScholarshipFormModal from "./ScholarshipFormModal";
import ScholarshipDetailsModal from "./ScholarshipDetailsModal";
import DeleteConfirmModal from "./DeleteConfirmModal";

const collator = new Intl.Collator(undefined, {
  numeric: true,
  sensitivity: "base",
});

const statusCycleOrder = ["Active", "Closing Soon", "Draft", "Closed"];

const emptySubscribe = () => () => {};
const getServerSnapshot = () => null;
const getClientTodayUtc = () => {
  const now = new Date();
  return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
};

export default function AdminScholarships() {
  const [scholarships, setScholarships] = useState(initialAdminScholarships);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [level, setLevel] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [sortConfig, setSortConfig] = useState(null);
  const [sortAnnouncement, setSortAnnouncement] = useState("");
  const [viewMode, setViewMode] = useState("table");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const referenceTimestamp = useSyncExternalStore(
    emptySubscribe,
    getClientTodayUtc,
    getServerSnapshot
  );

  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [viewingItem, setViewingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);

  const featuredList = useMemo(
    () => scholarships.filter((s) => s.featured).slice(0, 3),
    [scholarships]
  );

  const hasActiveFilters =
    search.trim() !== "" ||
    category !== "All" ||
    status !== "All" ||
    level !== "All" ||
    sortBy !== "default" ||
    sortConfig !== null;

  const filteredAndSorted = useMemo(() => {
    const query = search.toLowerCase().trim();

    const filtered = scholarships.filter((item) => {
      const matchesCategory =
        category === "All" || item.category === category;
      const matchesStatus = status === "All" || item.status === status;
      const matchesLevel = level === "All" || item.level === level;

      const matchesSearch =
        query === "" ||
        item.name.toLowerCase().includes(query) ||
        item.provider.toLowerCase().includes(query) ||
        item.id.toLowerCase().includes(query) ||
        item.tags.some((tag) => tag.toLowerCase().includes(query));

      return matchesCategory && matchesStatus && matchesLevel && matchesSearch;
    });

    const result = [...filtered];

    if (sortConfig) {
      const factor = sortConfig.direction === "ascending" ? 1 : -1;
      result.sort((a, b) => {
        if (sortConfig.key === "amount") {
          return factor * (a.amountValue - b.amountValue);
        }
        if (sortConfig.key === "applicants") {
          return factor * (a.applicants - b.applicants);
        }
        if (sortConfig.key === "deadline") {
          return (
            factor *
            (new Date(`${a.deadline}T00:00:00Z`).getTime() -
              new Date(`${b.deadline}T00:00:00Z`).getTime())
          );
        }
        return factor * collator.compare(a.name, b.name);
      });
      return result;
    }

    if (sortBy === "deadline-asc") {
      result.sort(
        (a, b) =>
          new Date(`${a.deadline}T00:00:00Z`).getTime() -
          new Date(`${b.deadline}T00:00:00Z`).getTime()
      );
    } else if (sortBy === "amount-desc") {
      result.sort((a, b) => b.amountValue - a.amountValue);
    } else if (sortBy === "applicants-desc") {
      result.sort((a, b) => b.applicants - a.applicants);
    } else if (sortBy === "name-asc") {
      result.sort((a, b) => collator.compare(a.name, b.name));
    }

    return result;
  }, [scholarships, search, category, status, level, sortBy, sortConfig]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAndSorted.length / pageSize)
  );
  const safePage = Math.min(currentPage, totalPages);

  const paginatedScholarships = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredAndSorted.slice(start, start + pageSize);
  }, [filteredAndSorted, safePage, pageSize]);

  const resetPageAndSet = (setter) => (value) => {
    setter(value);
    setCurrentPage(1);
  };

  const handleColumnSort = (key) => {
    const nextDirection =
      sortConfig?.key === key && sortConfig.direction === "ascending"
        ? "descending"
        : "ascending";

    setSortConfig({ key, direction: nextDirection });
    setSortBy("default");
    setCurrentPage(1);
    setSortAnnouncement(
      `Sorted by ${key}, ${nextDirection}, ${filteredAndSorted.length} scholarships`
    );
  };

  const handleToolbarSortChange = (value) => {
    setSortBy(value);
    setSortConfig(null);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearch("");
    setCategory("All");
    setStatus("All");
    setLevel("All");
    setSortBy("default");
    setSortConfig(null);
    setCurrentPage(1);
  };

  const handleSaveScholarship = (payload) => {
    const todayLabel = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    if (editingItem) {
      setScholarships((prev) =>
        prev.map((item) =>
          item.id === editingItem.id
            ? { ...item, ...payload, updatedAt: todayLabel }
            : item
        )
      );
      toast.success(`Updated "${payload.name}".`);
    } else {
      const nextNum = scholarships.length + 1;
      const newScholarship = {
        ...payload,
        id: `SCH-2026-${String(nextNum).padStart(3, "0")}`,
        applicants: 0,
        updatedAt: todayLabel,
      };
      setScholarships((prev) => [newScholarship, ...prev]);
      setCurrentPage(1);
      toast.success(`Published "${payload.name}".`);
    }

    setFormOpen(false);
    setEditingItem(null);
  };

  const handleDeleteConfirm = (id) => {
    const target = scholarships.find((item) => item.id === id);
    setScholarships((prev) => prev.filter((item) => item.id !== id));
    setDeletingItem(null);
    toast.success(
      target ? `Removed "${target.name}".` : "Scholarship removed."
    );
  };

  const handleToggleFeatured = (id) => {
    let nextFeatured = false;
    setScholarships((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        nextFeatured = !item.featured;
        return { ...item, featured: nextFeatured };
      })
    );
    toast.success(
      nextFeatured ? "Pinned to featured listings." : "Removed from featured."
    );
  };

  const handleCycleStatus = (id) => {
    let nextStatus = "Active";
    setScholarships((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const currentIndex = statusCycleOrder.indexOf(item.status);
        nextStatus =
          statusCycleOrder[(currentIndex + 1) % statusCycleOrder.length];
        return { ...item, status: nextStatus };
      })
    );
    toast.success(`Status changed to ${nextStatus}.`);
  };

  const handleExportCsv = () => {
    if (filteredAndSorted.length === 0) {
      toast.error("No scholarships to export.");
      return;
    }

    const headers = [
      "ID",
      "Name",
      "Provider",
      "Category",
      "Level",
      "Amount",
      "Deadline",
      "Status",
      "Applicants",
    ];
    const escapeCell = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const rows = filteredAndSorted.map((item) =>
      [
        item.id,
        item.name,
        item.provider,
        item.category,
        item.level,
        item.amount,
        item.deadline,
        item.status,
        item.applicants,
      ]
        .map(escapeCell)
        .join(",")
    );

    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "scholarpath-admin-scholarships.csv";
    link.click();
    URL.revokeObjectURL(url);
    toast.success(
      `Exported ${filteredAndSorted.length} scholarship${
        filteredAndSorted.length === 1 ? "" : "s"
      }.`
    );
  };

  return (
    <div className="mx-auto max-w-[1500px] space-y-6 pb-8">
      <AdminScholarshipsHeader
        scholarships={scholarships}
        activeCategory={category}
        onSelectCategory={resetPageAndSet(setCategory)}
        onAddClick={() => {
          setEditingItem(null);
          setFormOpen(true);
        }}
        onExportClick={handleExportCsv}
      />

      {/* Featured Spotlight Strip */}
      {featuredList.length > 0 && (
        <section className="rounded-2xl border border-[#efe2b5] bg-[#fffcf2] p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Star size={15} fill="#ffca43" className="text-[#c59617]" />
              <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-[#8a650c]">
                Featured Student Spotlight
              </h2>
            </div>
            <span className="text-[11px] text-[#8b8165]">
              Pinned to student discovery top row
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {featuredList.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setViewingItem(item)}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#efe2b5] bg-white p-3.5 text-left transition hover:-translate-y-0.5 hover:border-[#ffca43]"
              >
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-[#152728]">
                    {item.name}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-[#697a79]">
                    {item.provider}
                  </p>
                </div>
                <span className="shrink-0 rounded-lg bg-[#fff5d9] px-2.5 py-1 text-xs font-bold text-[#9a6b00]">
                  {item.amount}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      <AdminScholarshipToolbar
        search={search}
        onSearchChange={resetPageAndSet(setSearch)}
        category={category}
        onCategoryChange={resetPageAndSet(setCategory)}
        status={status}
        onStatusChange={resetPageAndSet(setStatus)}
        level={level}
        onLevelChange={resetPageAndSet(setLevel)}
        sortBy={sortBy}
        onSortChange={handleToolbarSortChange}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        hasActiveFilters={hasActiveFilters}
        onReset={handleResetFilters}
      />

      <AdminScholarshipList
        scholarships={paginatedScholarships}
        totalFiltered={filteredAndSorted.length}
        currentPage={safePage}
        totalPages={totalPages}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        onPageSizeChange={(nextSize) => {
          setPageSize(nextSize);
          setCurrentPage(1);
        }}
        viewMode={viewMode}
        sortConfig={sortConfig}
        sortAnnouncement={sortAnnouncement}
        onColumnSort={handleColumnSort}
        referenceTimestamp={referenceTimestamp}
        onView={setViewingItem}
        onEdit={(item) => {
          setEditingItem(item);
          setFormOpen(true);
        }}
        onDelete={setDeletingItem}
        onToggleFeatured={handleToggleFeatured}
        onCycleStatus={handleCycleStatus}
        onResetFilters={handleResetFilters}
      />

      <ScholarshipFormModal
        isOpen={formOpen}
        initialData={editingItem}
        onClose={() => {
          setFormOpen(false);
          setEditingItem(null);
        }}
        onSave={handleSaveScholarship}
      />

      <ScholarshipDetailsModal
        scholarship={viewingItem}
        onClose={() => setViewingItem(null)}
        onEdit={(item) => {
          setViewingItem(null);
          setEditingItem(item);
          setFormOpen(true);
        }}
      />

      <DeleteConfirmModal
        scholarship={deletingItem}
        onClose={() => setDeletingItem(null)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}

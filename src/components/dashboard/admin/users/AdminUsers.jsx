"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "react-hot-toast";
import {
  ArrowLeft,
  Ban,
  CheckCircle2,
  Clock3,
  Download,
  Eye,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  SearchX,
  Trash2,
  Users,
} from "lucide-react";

import {
  initialAdminUsers,
  userRoles,
  userStatuses,
} from "./adminUsersData";
import {
  UserDeleteModal,
  UserDetailsModal,
  UserFormModal,
} from "./UserModals";
import AdminPagination from "../shared/AdminPagination";
import { exportRowsToCsv, SortHeaderButton } from "../shared/adminHelpers";

const collator = new Intl.Collator(undefined, {
  numeric: true,
  sensitivity: "base",
});

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
  "Pending KYC": "bg-[#fff5d9] text-[#9a6b00] border-[#f4dc95]",
  Suspended: "bg-rose-50 text-rose-700 border-rose-200/80",
};

const roleBadgeStyles = {
  Student: "bg-[#eaf2ff] text-[#355f96] border-[#d6e4fb]",
  Reviewer: "bg-[#eaf5ed] text-[#278653] border-[#d3ebd9]",
  "Provider Admin": "bg-[#f1edff] text-[#6d4cb6] border-[#e2dafc]",
  Admin: "bg-[#152728] text-[#ffca43] border-[#152728]",
};

const roleBarColors = {
  Student: "bg-[#355f96]",
  "Provider Admin": "bg-[#7655bd]",
  Reviewer: "bg-[#278653]",
  Admin: "bg-[#ffca43]",
};

function UserStatusIcon({ status }) {
  if (status === "Active") return <CheckCircle2 size={12} />;
  if (status === "Pending KYC") return <Clock3 size={12} />;
  return <Ban size={12} />;
}

export default function AdminUsers() {
  const [users, setUsers] = useState(initialAdminUsers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortConfig, setSortConfig] = useState(null);
  const [sortAnnouncement, setSortAnnouncement] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [viewingItem, setViewingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);

  const roleCounts = useMemo(() => {
    const map = { All: users.length };
    for (const r of userRoles) {
      if (r !== "All") {
        map[r] = users.filter((u) => u.role === r).length;
      }
    }
    return map;
  }, [users]);

  const roleBreakdown = useMemo(() => {
    const total = users.length || 1;
    return ["Student", "Provider Admin", "Reviewer", "Admin"].map((role) => {
      const count = users.filter((u) => u.role === role).length;
      return { role, count, pct: Math.round((count / total) * 100) };
    });
  }, [users]);

  const hasActiveFilters =
    search.trim() !== "" ||
    roleFilter !== "All" ||
    statusFilter !== "All" ||
    sortConfig !== null;

  const filteredAndSorted = useMemo(() => {
    const query = search.toLowerCase().trim();
    const filtered = users.filter((u) => {
      const matchesRole = roleFilter === "All" || u.role === roleFilter;
      const matchesStatus =
        statusFilter === "All" || u.status === statusFilter;
      const matchesSearch =
        query === "" ||
        u.name.toLowerCase().includes(query) ||
        u.email.toLowerCase().includes(query) ||
        u.id.toLowerCase().includes(query) ||
        u.state.toLowerCase().includes(query) ||
        u.educationOrUnit.toLowerCase().includes(query);
      return matchesRole && matchesStatus && matchesSearch;
    });

    const result = [...filtered];

    if (sortConfig) {
      const factor = sortConfig.direction === "ascending" ? 1 : -1;
      result.sort((a, b) => {
        if (sortConfig.key === "applicationsCount") {
          return factor * (a.applicationsCount - b.applicationsCount);
        }
        if (sortConfig.key === "profileCompletion") {
          return factor * (a.profileCompletion - b.profileCompletion);
        }
        return factor * collator.compare(a.name, b.name);
      });
    }

    return result;
  }, [users, search, roleFilter, statusFilter, sortConfig]);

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
    setCurrentPage(1);
    setSortAnnouncement(
      `Sorted by ${key}, ${nextDirection}, ${filteredAndSorted.length} users`
    );
  };

  const resetFilters = () => {
    setSearch("");
    setRoleFilter("All");
    setStatusFilter("All");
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
      setUsers((prev) =>
        prev.map((u) => (u.id === editingItem.id ? { ...u, ...payload } : u))
      );
      toast.success(`Updated account for "${payload.name}".`);
    } else {
      const nextNum = users.length + 1;
      setUsers((prev) => [
        {
          ...payload,
          id: `USR-2026-${String(nextNum).padStart(3, "0")}`,
          applicationsCount: 0,
          profileCompletion: payload.role === "Student" ? 45 : 100,
          joinedAt: today,
          lastActive: "Invited just now",
        },
        ...prev,
      ]);
      setCurrentPage(1);
      toast.success(`Invited "${payload.name}" as ${payload.role}.`);
    }

    setFormOpen(false);
    setEditingItem(null);
  };

  const handleCycleStatus = (id) => {
    const order = ["Active", "Pending KYC", "Suspended"];
    let nextStatus = "Active";
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== id) return u;
        nextStatus = order[(order.indexOf(u.status) + 1) % order.length];
        return { ...u, status: nextStatus };
      })
    );
    toast.success(`Account status changed to ${nextStatus}.`);
  };

  const handleDelete = (id) => {
    const target = users.find((u) => u.id === id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
    setDeletingItem(null);
    toast.success(target ? `Removed "${target.name}".` : "User removed.");
  };

  const handleExport = () => {
    if (filteredAndSorted.length === 0) {
      toast.error("No users to export.");
      return;
    }

    exportRowsToCsv(
      "scholarpath-users.csv",
      [
        "ID",
        "Name",
        "Email",
        "Role",
        "State",
        "Unit / Course",
        "Applications",
        "Profile %",
        "Status",
      ],
      filteredAndSorted.map((u) => [
        u.id,
        u.name,
        u.email,
        u.role,
        u.state,
        u.educationOrUnit,
        u.applicationsCount,
        `${u.profileCompletion}%`,
        u.status,
      ])
    );
    toast.success(`Exported ${filteredAndSorted.length} users.`);
  };

  return (
    <div className="mx-auto max-w-[1500px] space-y-6 pb-8">
      {/* Segmented Role Header */}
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
                Access &amp; Accounts
              </span>
            </div>
            <h1 className="font-heading text-2xl font-bold text-[#152728]">
              User Directory
            </h1>
            <p className="mt-1 text-xs text-[#697a79]">
              Control student access, document reviewer seats, and partner
              provider logins.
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
              onClick={() => {
                setEditingItem(null);
                setFormOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-[#ffca43] px-4 py-2.5 text-xs font-bold text-[#152728] transition hover:bg-[#f5b91e]"
            >
              <Plus size={16} />
              Invite User
            </button>
          </div>
        </div>

        {/* Role Composition Visual Strip */}
        <div className="mt-5 rounded-xl bg-[#f7f8f6] p-4">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-semibold text-[#152728]">
              <Users size={14} className="text-[#a47a13]" />
              Account Role Composition
            </span>
            <span className="text-[11px] text-[#8b9997]">
              {users.length} total accounts
            </span>
          </div>

          <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#e6eae7]">
            {roleBreakdown.map((item) =>
              item.count > 0 ? (
                <div
                  key={item.role}
                  style={{ width: `${item.pct}%` }}
                  className={roleBarColors[item.role]}
                  title={`${item.role}: ${item.count}`}
                />
              ) : null
            )}
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {userRoles.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => {
                  setRoleFilter(role);
                  setCurrentPage(1);
                }}
                className={`inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  roleFilter === role
                    ? "bg-[#152728] text-[#ffca43]"
                    : "bg-white text-[#697a79] hover:text-[#152728]"
                }`}
              >
                {role !== "All" && (
                  <span
                    className={`h-2 w-2 rounded-full ${roleBarColors[role]}`}
                  />
                )}
                <span>{role}</span>
                <span className="font-bold">{roleCounts[role] || 0}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Search & Status Controls */}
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
            placeholder="Search name, email, state, or ID..."
            aria-label="Search users"
            className="h-10 w-full rounded-xl border border-[#e6eae7] bg-[#fafbf9] pl-9 pr-3 text-xs text-[#152728] outline-none focus:border-[#d6ad39]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter by account status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="h-10 rounded-xl border border-[#e6eae7] bg-[#fafbf9] px-3 text-xs font-semibold text-[#152728]"
          >
            {userStatuses.map((st) => (
              <option key={st} value={st}>
                {st === "All" ? "All Statuses" : st}
              </option>
            ))}
          </select>

          <select
            aria-label="Users per page"
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="h-10 rounded-xl border border-[#e6eae7] bg-[#fafbf9] px-3 text-xs font-semibold text-[#152728]"
          >
            <option value={6}>6 / page</option>
            <option value={10}>10 / page</option>
            <option value={15}>15 / page</option>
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

      {/* Users Table + Mobile Cards */}
      <section className="overflow-hidden rounded-2xl border border-[#e6eae7] bg-white">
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
              No users match your filters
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
          <>
            <div
              tabIndex={0}
              role="region"
              aria-label="User management table"
              className="hidden overflow-x-auto md:block"
            >
              <table className="w-full min-w-[880px] border-separate border-spacing-0 text-left">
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
                        label="Account"
                        columnKey="name"
                        sortConfig={sortConfig}
                        onColumnSort={handleColumnSort}
                      />
                    </th>
                    <th
                      scope="col"
                      className="border-b border-[#edf0ed] px-4 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-[#697a79]"
                    >
                      Role &amp; Unit
                    </th>
                    <th
                      scope="col"
                      className="border-b border-[#edf0ed] px-4 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-[#697a79]"
                    >
                      State
                    </th>
                    <th
                      scope="col"
                      aria-sort={
                        sortConfig?.key === "applicationsCount"
                          ? sortConfig.direction
                          : undefined
                      }
                      className="border-b border-[#edf0ed] p-0"
                    >
                      <SortHeaderButton
                        label="Apps"
                        columnKey="applicationsCount"
                        sortConfig={sortConfig}
                        onColumnSort={handleColumnSort}
                      />
                    </th>
                    <th
                      scope="col"
                      aria-sort={
                        sortConfig?.key === "profileCompletion"
                          ? sortConfig.direction
                          : undefined
                      }
                      className="border-b border-[#edf0ed] p-0"
                    >
                      <SortHeaderButton
                        label="Profile %"
                        columnKey="profileCompletion"
                        sortConfig={sortConfig}
                        onColumnSort={handleColumnSort}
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
                  {paginated.map((user) => {
                    const initials = user.name
                      .split(" ")
                      .filter(Boolean)
                      .slice(0, 2)
                      .map((p) => p[0])
                      .join("")
                      .toUpperCase();

                    return (
                      <tr
                        key={user.id}
                        className="transition hover:bg-[#fbfcfa]"
                      >
                        <td className="border-b border-[#edf0ed] px-4 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#152728] font-heading text-[11px] font-bold text-[#ffca43]">
                              {initials}
                            </div>
                            <div className="min-w-0">
                              <button
                                type="button"
                                onClick={() => setViewingItem(user)}
                                className="text-left text-sm font-bold text-[#152728] hover:text-[#9a761d]"
                              >
                                {user.name}
                              </button>
                              <p className="truncate text-xs text-[#697a79]">
                                {user.email}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="border-b border-[#edf0ed] px-4 py-3.5">
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${
                              roleBadgeStyles[user.role]
                            }`}
                          >
                            {user.role}
                          </span>
                          <p className="mt-1 max-w-[200px] truncate text-xs text-[#697a79]">
                            {user.educationOrUnit}
                          </p>
                        </td>
                        <td className="whitespace-nowrap border-b border-[#edf0ed] px-4 py-3.5 text-xs text-[#435451]">
                          {user.state}
                        </td>
                        <td className="border-b border-[#edf0ed] px-4 py-3.5 text-xs font-bold text-[#152728]">
                          {user.applicationsCount}
                        </td>
                        <td className="border-b border-[#edf0ed] px-4 py-3.5">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-16 overflow-hidden rounded-full bg-[#edf0ed]">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-[#152728] to-[#ffca43]"
                                style={{ width: `${user.profileCompletion}%` }}
                              />
                            </div>
                            <span className="text-xs font-bold text-[#152728]">
                              {user.profileCompletion}%
                            </span>
                          </div>
                        </td>
                        <td className="border-b border-[#edf0ed] px-4 py-3.5">
                          <button
                            type="button"
                            onClick={() => handleCycleStatus(user.id)}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                              statusStyles[user.status]
                            }`}
                          >
                            <UserStatusIcon status={user.status} />
                            {user.status}
                          </button>
                        </td>
                        <td className="border-b border-[#edf0ed] px-4 py-3.5 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => setViewingItem(user)}
                              aria-label={`Inspect ${user.name}`}
                              className="rounded-lg p-1.5 text-[#697a79] hover:bg-[#f2f5f2] hover:text-[#152728]"
                            >
                              <Eye size={15} />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingItem(user);
                                setFormOpen(true);
                              }}
                              aria-label={`Edit ${user.name}`}
                              className="rounded-lg p-1.5 text-[#697a79] hover:bg-[#fff5d9] hover:text-[#152728]"
                            >
                              <Pencil size={15} />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeletingItem(user)}
                              aria-label={`Remove ${user.name}`}
                              className="rounded-lg p-1.5 text-[#697a79] hover:bg-rose-50 hover:text-rose-600"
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

            <div className="divide-y divide-[#edf0ed] md:hidden">
              {paginated.map((user) => (
                <div key={user.id} className="space-y-2.5 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-[#152728]">
                        {user.name}
                      </p>
                      <p className="text-xs text-[#697a79]">{user.email}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCycleStatus(user.id)}
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                        statusStyles[user.status]
                      }`}
                    >
                      <UserStatusIcon status={user.status} />
                      {user.status}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                        roleBadgeStyles[user.role]
                      }`}
                    >
                      {user.role}
                    </span>
                    <span className="text-[#697a79]">{user.state}</span>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#edf0ed] pt-2.5">
                    <button
                      type="button"
                      onClick={() => setViewingItem(user)}
                      className="rounded-lg bg-[#f4f6f4] px-3 py-1.5 text-xs font-semibold text-[#152728]"
                    >
                      Details
                    </button>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingItem(user);
                          setFormOpen(true);
                        }}
                        aria-label={`Edit ${user.name}`}
                        className="rounded-lg border border-[#e6eae7] p-1.5 text-[#152728]"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingItem(user)}
                        aria-label={`Remove ${user.name}`}
                        className="rounded-lg border border-[#e6eae7] p-1.5 text-rose-600"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        <AdminPagination
          currentPage={safePage}
          totalPages={totalPages}
          pageSize={pageSize}
          totalFiltered={filteredAndSorted.length}
          itemLabel="users"
          onPageChange={setCurrentPage}
          ariaLabel="User management pagination"
        />
      </section>

      <UserFormModal
        isOpen={formOpen}
        initialData={editingItem}
        onClose={() => {
          setFormOpen(false);
          setEditingItem(null);
        }}
        onSave={handleSave}
      />

      <UserDetailsModal
        user={viewingItem}
        onClose={() => setViewingItem(null)}
        onEdit={(item) => {
          setViewingItem(null);
          setEditingItem(item);
          setFormOpen(true);
        }}
      />

      <UserDeleteModal
        user={deletingItem}
        onClose={() => setDeletingItem(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}

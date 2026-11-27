"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "react-hot-toast";
import {
  ArrowUpRight,
  Bell,
  BellOff,
  CalendarClock,
  Check,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  FileText,
  Search,
  Settings,
  Sparkles,
  Trash2,
} from "lucide-react";

import {
  initialNotifications,
  notificationCategories,
} from "./notificationsData";
import { useNotifications } from "./NotificationContext";

const categoryIconStyles = {
  Deadlines: "bg-rose-50 text-rose-600",
  "AI Matches": "bg-[#fff5d9] text-[#a47a13]",
  Documents: "bg-[#eaf5ed] text-[#278653]",
  Applications: "bg-[#eaf2ff] text-[#355f96]",
};

function CategoryIcon({ category }) {
  switch (category) {
    case "Deadlines":
      return <CalendarClock size={19} />;
    case "AI Matches":
      return <Sparkles size={19} />;
    case "Documents":
      return <FileCheck2 size={19} />;
    case "Applications":
    default:
      return <FileText size={19} />;
  }
}

export default function StudentNotifications() {
  const notifCtx = useNotifications();
  const [fallbackNotifications, setFallbackNotifications] =
    useState(initialNotifications);

  const notifications = notifCtx?.notifications ?? fallbackNotifications;

  const [activeCategory, setActiveCategory] = useState("All");
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;

  const unreadCount = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications]
  );

  const categoryCounts = useMemo(() => {
    const map = { All: notifications.length };
    for (const cat of notificationCategories) {
      if (cat !== "All") {
        map[cat] = notifications.filter((n) => n.category === cat).length;
      }
    }
    return map;
  }, [notifications]);

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim();
    return notifications.filter((item) => {
      const catOk =
        activeCategory === "All" || item.category === activeCategory;
      const unreadOk = !unreadOnly || item.unread;
      const searchOk =
        query === "" ||
        item.title.toLowerCase().includes(query) ||
        item.message.toLowerCase().includes(query);
      return catOk && unreadOk && searchOk;
    });
  }, [notifications, activeCategory, unreadOnly, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage]);

  const markAllRead = () => {
    if (notifCtx) {
      notifCtx.markAllRead();
      return;
    }
    if (unreadCount === 0) {
      toast("All notifications are already read.");
      return;
    }
    setFallbackNotifications((prev) =>
      prev.map((n) => ({ ...n, unread: false }))
    );
    toast.success("Marked all notifications as read.");
  };

  const clearRead = () => {
    if (notifCtx) {
      notifCtx.clearRead();
      setCurrentPage(1);
      return;
    }
    const readCount = notifications.filter((n) => !n.unread).length;
    if (readCount === 0) {
      toast("No read notifications to clear.");
      return;
    }
    setFallbackNotifications((prev) => prev.filter((n) => n.unread));
    setCurrentPage(1);
    toast.success(`Cleared ${readCount} read notification(s).`);
  };

  const toggleRead = (id) => {
    if (notifCtx) {
      notifCtx.toggleRead(id);
      return;
    }
    setFallbackNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: !n.unread } : n))
    );
  };

  const dismissNotification = (id) => {
    if (notifCtx) {
      notifCtx.dismissNotification(id);
      return;
    }
    setFallbackNotifications((prev) => prev.filter((n) => n.id !== id));
    toast.success("Notification dismissed.");
  };

  const urgentDeadlinesCount = notifications.filter(
    (n) => n.category === "Deadlines" && n.unread
  ).length;
  const matchAlertsCount = notifications.filter(
    (n) => n.category === "AI Matches" && n.unread
  ).length;
  const docAlertsCount = notifications.filter(
    (n) => n.category === "Documents" && n.unread
  ).length;

  return (
    <div className="mx-auto max-w-[1440px] space-y-6 pb-8">
      {/* Header Bar */}
      <section className="rounded-2xl border border-[#e6eae7] bg-white p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#152728] text-[#ffca43]">
              <Bell size={22} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="font-heading text-2xl font-bold text-[#152728]">
                  Notifications Inbox
                </h1>
                <span className="rounded-full bg-[#fff5d9] px-3 py-0.5 text-xs font-bold text-[#a47a13]">
                  {unreadCount} Unread
                </span>
              </div>
              <p className="mt-1 text-xs text-[#697a79]">
                Stay on top of scholarship deadlines, AI match alerts, and
                document verification updates.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={markAllRead}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 py-2.5 text-xs font-semibold text-[#152728] transition hover:border-[#ffca43] hover:bg-[#fff7df]"
            >
              <CheckCheck size={15} className="text-[#278653]" />
              Mark All Read
            </button>
            <button
              type="button"
              onClick={clearRead}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 py-2.5 text-xs font-semibold text-[#697a79] transition hover:bg-rose-50 hover:text-rose-600"
            >
              <Trash2 size={14} />
              Clear Read
            </button>
          </div>
        </div>

        {/* Category Tabs + Search */}
        <div className="mt-5 flex flex-col gap-3 border-t border-[#edf0ed] pt-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {notificationCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setCurrentPage(1);
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  activeCategory === cat
                    ? "bg-[#152728] text-[#ffca43]"
                    : "bg-[#f5f7f5] text-[#697a79] hover:bg-[#fff5d9] hover:text-[#152728]"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                    activeCategory === cat
                      ? "bg-white/15 text-white"
                      : "bg-white text-[#152728]"
                  }`}
                >
                  {categoryCounts[cat] || 0}
                </span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative min-w-[210px] flex-1">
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
                placeholder="Search notifications..."
                aria-label="Search notifications"
                className="h-9 w-full rounded-xl border border-[#e6eae7] bg-[#fafbf9] pl-8 pr-3 text-xs text-[#152728] outline-none focus:border-[#d6ad39]"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setUnreadOnly((prev) => !prev);
                setCurrentPage(1);
              }}
              aria-pressed={unreadOnly}
              className={`h-9 rounded-xl border px-3 text-xs font-semibold transition ${
                unreadOnly
                  ? "border-[#ffca43] bg-[#fff5d9] text-[#9a6b00]"
                  : "border-[#e6eae7] bg-white text-[#697a79] hover:text-[#152728]"
              }`}
            >
              Unread Only
            </button>
          </div>
        </div>
      </section>

      {/* Main Inbox Feed + Right Alert Summary Rail */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_320px]">
        {/* Left: Notification Feed */}
        <section className="overflow-hidden rounded-2xl border border-[#e6eae7] bg-white">
          {paginated.length === 0 ? (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f3f5f2] text-[#697a79]">
                <BellOff size={24} />
              </div>
              <h2 className="mt-4 font-heading text-base font-bold text-[#152728]">
                You&apos;re all caught up
              </h2>
              <p className="mt-1 text-xs text-[#8b9997]">
                No notifications match your current filter.
              </p>
              {(activeCategory !== "All" || unreadOnly || search !== "") && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("All");
                    setUnreadOnly(false);
                    setSearch("");
                    setCurrentPage(1);
                  }}
                  className="mt-4 rounded-full bg-[#152728] px-4 py-2 text-xs font-semibold text-white"
                >
                  Show all notifications
                </button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-[#edf0ed]">
              {paginated.map((item) => (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between gap-4 p-5 transition sm:flex-row sm:items-start ${
                    item.unread
                      ? "bg-[#fffdf6] hover:bg-[#fffaf0]"
                      : "bg-white hover:bg-[#fbfcfa]"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        categoryIconStyles[item.category] ||
                        "bg-[#f2f5f2] text-[#152728]"
                      }`}
                    >
                      <CategoryIcon category={item.category} />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        {item.unread && (
                          <span
                            className="h-2 w-2 rounded-full bg-[#ffca43]"
                            title="Unread"
                          />
                        )}
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8b9997]">
                          {item.category}
                        </span>
                        <span className="text-[11px] text-[#9aa6a3]">
                          • {item.time}
                        </span>
                        {item.priority === "urgent" && (
                          <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-700">
                            Action Needed
                          </span>
                        )}
                      </div>

                      <h2 className="mt-1 font-heading text-sm font-bold text-[#152728] sm:text-base">
                        {item.title}
                      </h2>

                      <p className="mt-1 text-xs leading-5 text-[#697a79]">
                        {item.message}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        <Link
                          href={item.actionHref}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#9a761d] transition hover:text-[#152728] hover:underline"
                        >
                          {item.actionLabel}
                          <ArrowUpRight size={13} />
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5 self-end sm:self-start">
                    <button
                      type="button"
                      onClick={() => toggleRead(item.id)}
                      title={item.unread ? "Mark as read" : "Mark as unread"}
                      aria-label={
                        item.unread ? "Mark as read" : "Mark as unread"
                      }
                      className={`rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold transition ${
                        item.unread
                          ? "border-[#e6eae7] bg-white text-[#152728] hover:border-[#ffca43]"
                          : "border-[#edf0ed] bg-[#f7f8f6] text-[#697a79] hover:text-[#152728]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1">
                        <Check size={12} />
                        {item.unread ? "Mark Read" : "Unread"}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => dismissNotification(item.id)}
                      aria-label={`Dismiss ${item.title}`}
                      className="rounded-xl border border-[#e6eae7] p-1.5 text-[#8b9997] transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Pagination Footer */}
          <div className="flex flex-col justify-between gap-3 border-t border-[#edf0ed] px-5 py-4 sm:flex-row sm:items-center">
            <p className="text-xs text-[#8b9997]">
              Showing{" "}
              <span className="font-semibold text-[#152728]">
                {filtered.length === 0 ? 0 : (safePage - 1) * pageSize + 1} -{" "}
                {Math.min(safePage * pageSize, filtered.length)}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-[#152728]">
                {filtered.length}
              </span>{" "}
              notifications
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
                aria-label="Previous page"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e6eae7] text-[#152728] hover:bg-[#f7f8f6] disabled:opacity-40"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="min-w-16 text-center text-xs font-semibold text-[#152728]">
                Page {safePage} of {totalPages}
              </span>
              <button
                type="button"
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                disabled={safePage === totalPages}
                aria-label="Next page"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e6eae7] text-[#152728] hover:bg-[#f7f8f6] disabled:opacity-40"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </section>

        {/* Right Sticky Summary Rail */}
        <aside className="space-y-5 xl:sticky xl:top-[96px] xl:self-start">
          <div className="rounded-2xl bg-gradient-to-br from-[#152728] via-[#102227] to-[#0f2028] p-5 text-white shadow-lg shadow-[#152728]/10">
            <h2 className="font-heading text-sm font-bold text-[#ffca43]">
              Unread Breakdown
            </h2>
            <p className="mt-1 text-xs text-white/65">
              Priority alerts tailored to your scholarship roadmap.
            </p>

            <div className="mt-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between rounded-xl bg-white/[0.07] px-3.5 py-2.5">
                <span className="text-white/85">Deadline Alerts</span>
                <span className="font-bold text-[#ffca43]">
                  {urgentDeadlinesCount}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-white/[0.07] px-3.5 py-2.5">
                <span className="text-white/85">New AI Matches</span>
                <span className="font-bold text-[#ffca43]">
                  {matchAlertsCount}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-white/[0.07] px-3.5 py-2.5">
                <span className="text-white/85">Document Updates</span>
                <span className="font-bold text-[#ffca43]">
                  {docAlertsCount}
                </span>
              </div>
            </div>

            <Link
              href="/dashboard/settings"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#ffca43] py-2.5 text-xs font-bold text-[#152728] transition hover:bg-[#ffd66c]"
            >
              <Settings size={14} />
              Alert Preferences
            </Link>
          </div>

          <div className="rounded-2xl border border-[#e6eae7] bg-white p-5">
            <h2 className="font-heading text-sm font-bold text-[#152728]">
              Next Critical Deadlines
            </h2>
            <div className="mt-3 space-y-3">
              <div className="rounded-xl bg-[#f7f8f6] p-3">
                <p className="text-xs font-bold text-[#152728]">
                  Women in STEM Grant
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#a47a13]">
                  Closes 8 Dec 2026
                </p>
              </div>
              <div className="rounded-xl bg-[#f7f8f6] p-3">
                <p className="text-xs font-bold text-[#152728]">
                  National Scholarship Scheme
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#697a79]">
                  Closes 15 Dec 2026
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  Settings,
  LogOut,
  LayoutDashboard,
  CheckCheck,
  CalendarClock,
  Sparkles,
  FileCheck2,
  FileText,
  ArrowUpRight,
  UserRound,
  X,
} from "lucide-react";
import { useNotifications } from "./notifications/NotificationContext";

function NotifIcon({ category }) {
  switch (category) {
    case "Deadlines":
      return <CalendarClock size={15} />;
    case "AI Matches":
      return <Sparkles size={15} />;
    case "Documents":
      return <FileCheck2 size={15} />;
    case "Applications":
    default:
      return <FileText size={15} />;
  }
}

export default function Navbar({
  user,
  role = "student",
  onMenuClick,
  onLogout,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const dropdownRef = useRef(null);
  const notifRef = useRef(null);

  const notifCtx = useNotifications();
  const notifications = notifCtx?.notifications || [];
  const unreadCount = notifCtx?.unreadCount || 0;

  const isAdmin = role === "admin";
  const displayName = user?.name || (isAdmin ? "Administrator" : "Student");
  const displayEmail =
    user?.email || (isAdmin ? "admin@scholarpath.ai" : "student@example.com");

  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  useEffect(() => {
    if (!menuOpen && !notifOpen) return;

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotifOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setNotifOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen, notifOpen]);

  const settingsHref = isAdmin
    ? "/dashboard/admin/settings"
    : "/dashboard/settings";
  const overviewHref = isAdmin ? "/dashboard/admin" : "/dashboard";
  const notificationsPageHref = isAdmin
    ? "/dashboard/admin/verification"
    : "/dashboard/notifications";

  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between gap-3 border-b border-[#e6eae7] bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      {/* Left: Menu + Search */}
      <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-5">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open sidebar"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e6eae7] text-[#152728] transition hover:bg-[#f7f8f6] lg:hidden"
        >
          <Menu size={21} />
        </button>

        <div className="relative w-full max-w-[480px]">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#899694]"
          />

          <input
            type="search"
            placeholder={
              isAdmin
                ? "Search scholarships, providers, students..."
                : "Search scholarships, applications..."
            }
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] pl-10 pr-4 text-xs text-[#152728] outline-none transition placeholder:text-[#a0aaa7] focus:border-[#d5a928] focus:ring-4 focus:ring-[#ffca43]/10 sm:text-sm"
          />
        </div>
      </div>

      {/* Right: Notifications + User Dropdown */}
      <div className="flex shrink-0 items-center gap-3 sm:gap-5">
        {/* Notifications Bell Dropdown */}
        <div ref={notifRef} className="relative">
          <button
            type="button"
            aria-label={`Notifications (${unreadCount} unread)`}
            aria-expanded={notifOpen}
            aria-haspopup="menu"
            onClick={() => {
              setNotifOpen((prev) => !prev);
              setMenuOpen(false);
            }}
            className={`relative flex h-10 w-10 items-center justify-center rounded-xl transition ${
              notifOpen
                ? "bg-[#fff7df] text-[#152728]"
                : "text-[#697a79] hover:bg-[#f7f8f6] hover:text-[#152728]"
            }`}
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white ring-2 ring-white">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div
              role="menu"
              className="absolute right-0 mt-2 w-[320px] overflow-hidden rounded-2xl border border-[#e6eae7] bg-white shadow-xl shadow-[#152728]/10 sm:w-[360px]"
            >
              <div className="flex items-center justify-between border-b border-[#edf0ed] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="font-heading text-sm font-bold text-[#152728]">
                    Notifications
                  </span>
                  <span className="rounded-full bg-[#fff5d9] px-2 py-0.5 text-[10px] font-bold text-[#a47a13]">
                    {unreadCount} unread
                  </span>
                </div>

                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={() => notifCtx?.markAllRead()}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#278653] hover:underline"
                  >
                    <CheckCheck size={13} />
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-80 divide-y divide-[#edf0ed] overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-xs text-[#8b9997]">
                    No notifications right now.
                  </div>
                ) : (
                  notifications.slice(0, 5).map((item) => (
                    <div
                      key={item.id}
                      className={`flex items-start gap-2.5 px-4 py-3 transition ${
                        item.unread
                          ? "bg-[#fffdf6] hover:bg-[#fff8e6]"
                          : "bg-white hover:bg-[#fafcfb]"
                      }`}
                    >
                      <Link
                        href={item.actionHref || notificationsPageHref}
                        onClick={() => {
                          notifCtx?.markAsRead(item.id);
                          setNotifOpen(false);
                        }}
                        className="flex min-w-0 flex-1 items-start gap-3"
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f3f5f2] text-[#152728]">
                          <NotifIcon category={item.category} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            {item.unread && (
                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ffca43]" />
                            )}
                            <p className="truncate text-xs font-bold text-[#152728]">
                              {item.title}
                            </p>
                          </div>
                          <p className="mt-0.5 line-clamp-2 text-[11px] leading-4 text-[#697a79]">
                            {item.message}
                          </p>
                          <p className="mt-1 text-[10px] text-[#9aa6a3]">
                            {item.category} • {item.time}
                          </p>
                        </div>
                      </Link>

                      <button
                        type="button"
                        onClick={() => notifCtx?.dismissNotification(item.id)}
                        aria-label={`Dismiss ${item.title}`}
                        title="Dismiss"
                        className="mt-0.5 shrink-0 rounded-lg p-1 text-[#9aa6a3] transition hover:bg-rose-50 hover:text-rose-600"
                      >
                        <X size={13} />
                      </button>
                    </div>
                  ))
                )}
              </div>

              <div className="border-t border-[#edf0ed] bg-[#fafcfb] p-2.5">
                <Link
                  href={notificationsPageHref}
                  onClick={() => setNotifOpen(false)}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#152728] py-2 text-xs font-bold text-[#ffca43] transition hover:bg-[#203c3d]"
                >
                  {isAdmin
                    ? "Open Verification Queue"
                    : "View All Notifications"}
                  <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>
          )}
        </div>

        <div className="hidden h-9 w-px bg-[#e6eae7] sm:block" />

        {/* User Profile Dropdown */}
        <div ref={dropdownRef} className="relative">
          <button
            type="button"
            onClick={() => {
              setMenuOpen((prev) => !prev);
              setNotifOpen(false);
            }}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            className="flex items-center gap-2 rounded-xl p-1 transition hover:bg-[#f7f8f6] sm:gap-3"
          >
            <div className="hidden text-right sm:block">
              <p className="max-w-[130px] truncate text-xs font-semibold text-[#152728]">
                {displayName}
              </p>

              <p className="mt-0.5 text-[10px] text-[#899694]">
                {isAdmin ? "Administrator" : "Student"}
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#152728] text-xs font-bold text-[#ffca43]">
              {initials || "SP"}
            </div>

            <ChevronDown
              size={15}
              className={`hidden text-[#899694] transition-transform sm:block ${
                menuOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-[#e6eae7] bg-white p-1.5 shadow-xl shadow-[#152728]/10"
            >
              <div className="border-b border-[#edf0ed] px-3 py-2.5">
                <p className="truncate text-xs font-bold text-[#152728]">
                  {displayName}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-[#899694]">
                  {displayEmail}
                </p>
              </div>

              <div className="py-1">
                {!isAdmin && (
                  <Link
                    href="/dashboard/profile"
                    role="menuitem"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-[#435451] transition hover:bg-[#fff7df] hover:text-[#152728]"
                  >
                    <UserRound size={15} className="text-[#152728]" />
                    My Profile
                  </Link>
                )}

                <Link
                  href={overviewHref}
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-[#435451] transition hover:bg-[#f7f8f6] hover:text-[#152728]"
                >
                  <LayoutDashboard size={15} className="text-[#899694]" />
                  {isAdmin ? "Admin Overview" : "Dashboard Overview"}
                </Link>

                <Link
                  href={settingsHref}
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-[#435451] transition hover:bg-[#fff7df] hover:text-[#152728]"
                >
                  <Settings size={15} className="text-[#b58a20]" />
                  Account Settings
                </Link>
              </div>

              <div className="border-t border-[#edf0ed] pt-1">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onLogout?.();
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
                >
                  <LogOut size={15} />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

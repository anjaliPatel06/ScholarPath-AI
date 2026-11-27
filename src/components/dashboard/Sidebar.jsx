
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Search,
  ClipboardCheck,
  Trophy,
  Route,
  FileText,
  FolderLock,
  Building2,
  BookOpen,
  ShieldCheck,
  FileCheck,
  CalendarDays,
  Users,
  Settings,
  LogOut,
  X,
  Sparkles,
} from "lucide-react";

const studentLinks = [
  {
    title: "MAIN MENU",
    items: [
      { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
      { name: "Scholarships", href: "/dashboard/scholarships", icon: Search },
      { name: "Eligibility Checker", href: "/dashboard/eligibility", icon: ClipboardCheck },
      { name: "Win Score", href: "/dashboard/win-score", icon: Trophy },
      { name: "My Roadmap", href: "/dashboard/roadmap", icon: Route },
    ],
  },
  {
    title: "MY APPLICATIONS",
    items: [
      { name: "Applications", href: "/dashboard/applications", icon: FileText },
      { name: "Document Vault", href: "/dashboard/documents", icon: FolderLock },
    ],
  },
  {
    title: "ACCOUNT",
    items: [
      { name: "Settings", href: "/dashboard/settings", icon: Settings },
    ],
  },
];

const adminLinks = [
  {
    title: "OVERVIEW",
    items: [
      { name: "Dashboard", href: "/dashboard/admin", icon: LayoutDashboard },
    ],
  },
  {
    title: "SCHOLARSHIP MANAGEMENT",
    items: [
      { name: "Scholarships", href: "/dashboard/admin/scholarships", icon: BookOpen },
      { name: "Providers", href: "/dashboard/admin/providers", icon: Building2 },
      { name: "Eligibility Rules", href: "/dashboard/admin/eligibility-rules", icon: ClipboardCheck },
      { name: "Data Verification", href: "/dashboard/admin/verification", icon: ShieldCheck },
    ],
  },
  {
    title: "OPERATIONS",
    items: [
      { name: "Document Review", href: "/dashboard/admin/documents", icon: FileCheck },
      { name: "Deadlines", href: "/dashboard/admin/deadlines", icon: CalendarDays },
      { name: "User Management", href: "/dashboard/admin/users", icon: Users },
    ],
  },
  {
    title: "SETTINGS",
    items: [
      { name: "Settings", href: "/dashboard/admin/settings", icon: Settings },
    ],
  },
];

export default function Sidebar({
  role = "student",
  isOpen = false,
  onClose,
  onLogout,
}) {
  const pathname = usePathname();
  const isAdmin = role === "admin";
  const navigation = isAdmin ? adminLinks : studentLinks;

  const isActive = (href) => {
    if (href === "/dashboard" || href === "/dashboard/admin") {
      return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#0f2028]/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-[#e6eae7] bg-white transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-[#e6eae7] px-5">
          <Link
            href="/dashboard"
            onClick={onClose}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl text-[#152728]">
              <svg
            viewBox="0 0 40 40"
            className="h-[39px] w-[39px] text-accent"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="20" cy="20" r="7" fill="currentColor" />
            <g
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
            >
              <path d="M20 2V10 M20 30V38 M2 20H10 M30 20H38" />
              <path d="M7.3 7.3L13 13 M27 27L32.7 32.7" />
              <path d="M32.7 7.3L27 13 M13 27L7.3 32.7" />
            </g>
          </svg>
            </div>

            <div>
              <h2 className="font-heading text-[17px] font-bold leading-tight text-[#152728]">
                ScholarPath <span className="text-[#b58a20]">AI</span>
              </h2>
              <p className="mt-0.5 text-[10px] font-medium text-[#899694]">
                {isAdmin ? "Admin Portal" : "Student Portal"}
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-[#697a79] hover:bg-[#f2f5f3] lg:hidden"
          >
            <X size={19} />
          </button>
        </div>

        {/* Role Badge */}
        <div className="mx-4 mt-5 flex items-center gap-2 rounded-lg border border-[#e6eae7] bg-[#fafcfb] px-3 py-2.5">
          <Sparkles size={15} className="text-[#c79c2d]" />
          <span className="text-xs font-semibold text-[#152728]">
            {isAdmin ? "Administrator" : "Student Workspace"}
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-6">
          {navigation.map((group) => (
            <div key={group.title}>
              <p className="mb-3 px-3 text-[10px] font-bold tracking-[1.2px] text-[#a0aaa7]">
                {group.title}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={`group flex min-h-10 items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all duration-200 ${
                        active
                          ? "bg-[#fff7df] text-[#152728] shadow-sm"
                          : "text-[#697a79] hover:bg-[#f5f7f6] hover:text-[#152728]"
                      }`}
                    >
                      <Icon
                        size={18}
                        strokeWidth={active ? 2.2 : 1.7}
                        className={
                          active
                            ? "text-[#b58a20]"
                            : "text-[#899694] group-hover:text-[#152728]"
                        }
                      />

                      <span>{item.name}</span>

                      {active && (
                        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#d5a928]" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom Section */}
        <div className="shrink-0 border-t border-[#e6eae7] p-4">
          <div className="mb-3 rounded-xl bg-[#f7f8f6] p-3">
            <div className="flex items-center gap-2">
              <ShieldCheck size={17} className="text-emerald-600" />
              <span className="text-xs font-semibold text-[#152728]">
                {isAdmin ? "Admin Access" : "Your Data, Your Trust"}
              </span>
            </div>
            <p className="mt-1 text-[10px] leading-4 text-[#899694]">
              {isAdmin
                ? "Manage scholarship operations securely."
                : "Your scholarship journey, all in one place."}
            </p>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#697a79] transition hover:bg-red-50 hover:text-red-600"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}

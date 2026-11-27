"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "react-hot-toast";
import { useAuth } from "@/context/AuthContext";
import {
  AlertTriangle,
  ArrowLeft,
  Bell,
  Bot,
  Eye,
  EyeOff,
  Laptop,
  LogOut,
  Save,
  Settings,
  ShieldCheck,
  Sliders,
} from "lucide-react";

const adminTabs = [
  { id: "platform", label: "Platform & General", icon: Settings },
  { id: "ai", label: "AI & Verification", icon: Bot },
  { id: "security", label: "Team & Security", icon: ShieldCheck },
  { id: "alerts", label: "Alerts & Session", icon: Bell },
];

function AdminToggle({ title, description, checked, onChange }) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-xl border border-[#edf0ed] bg-[#fafcfb] p-4">
      <div>
        <p className="text-xs font-bold text-[#152728] sm:text-sm">{title}</p>
        <p className="mt-1 text-xs leading-5 text-[#697a79]">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition ${
          checked ? "bg-[#152728]" : "bg-[#d7deda]"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full transition ${
            checked ? "translate-x-6 bg-[#ffca43]" : "translate-x-1 bg-white"
          }`}
        />
      </button>
    </div>
  );
}

export default function AdminSettings({ admin }) {
  const { user: authUser, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("platform");

  const [platform, setPlatform] = useState({
    portalName: "ScholarPath AI",
    supportEmail: "support@scholarpath.ai",
    defaultPageSize: "6",
    autoArchiveClosed: true,
    maintenanceMode: false,
  });

  const [aiConfig, setAiConfig] = useState({
    autoVerifyThreshold: 95,
    strictEligibilityGate: true,
    requireProviderKyc: true,
    crawlerSyncFrequency: "Daily",
  });

  const [security, setSecurity] = useState({
    adminName: authUser?.full_name || admin?.name || "Administrator",
    adminEmail: authUser?.email || admin?.email || "admin@scholarpath.ai",
    enforceTwoFactor: true,
    auditRetention: "180 Days",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPwd, setShowPwd] = useState(false);

  const [alerts, setAlerts] = useState({
    newProviderAlert: true,
    flaggedQueueAlert: true,
    crawlerErrorAlert: true,
    dailyOpsDigest: true,
  });

  const handleSavePlatform = (e) => {
    e.preventDefault();
    toast.success("Platform configuration saved.");
  };

  const handleSaveAi = () => {
    toast.success("AI verification & matching thresholds updated.");
  };

  const handleSavePassword = (e) => {
    e.preventDefault();
    if (!security.currentPassword || security.newPassword.length < 8) {
      toast.error("Admin password must be at least 8 characters.");
      return;
    }
    if (security.newPassword !== security.confirmPassword) {
      toast.error("New passwords do not match.");
      return;
    }
    setSecurity((prev) => ({
      ...prev,
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    }));
    toast.success("Administrator password updated.");
  };

  const handleSignOut = async () => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem("scholarpath_user");
        window.localStorage.removeItem("scholarpath_role");
        window.sessionStorage.clear();
      } catch {
        // ignore storage errors
      }
    }
    await logout({ redirectTo: "/" });
    toast.success("Signed out of Admin Portal.");
  };

  return (
    <div className="mx-auto max-w-[1440px] space-y-6 pb-8">
      {/* Admin Header + Horizontal Tab Strip */}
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
                System Configuration
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-heading text-2xl font-bold text-[#152728]">
                Admin Settings
              </h1>
              <span className="rounded-full bg-[#152728] px-3 py-1 text-[10px] font-bold tracking-wide text-[#ffca43]">
                SUPER ADMIN
              </span>
            </div>
            <p className="mt-1 text-xs text-[#697a79]">
              Control platform behavior, AI verification thresholds, security
              policies, and administrator sessions.
            </p>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700 transition hover:bg-rose-100"
          >
            <LogOut size={15} />
            Sign Out
          </button>
        </div>

        {/* Horizontal Tab Strip */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-[#edf0ed] pt-4">
          {adminTabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                  active
                    ? "bg-[#152728] text-[#ffca43] shadow-xs"
                    : "bg-[#f5f7f5] text-[#697a79] hover:bg-[#fff5d9] hover:text-[#152728]"
                }`}
              >
                <Icon size={15} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Maintenance Warning */}
      {platform.maintenanceMode && (
        <div
          role="alert"
          className="flex items-center gap-3 rounded-2xl border border-[#f4dc95] bg-[#fff9e6] p-4 text-xs font-semibold text-[#8a650c]"
        >
          <AlertTriangle size={18} className="shrink-0 text-[#c59617]" />
          Maintenance Mode is currently enabled — student submissions are paused
          while admin operations continue.
        </div>
      )}

      {/* Tab Content */}
      {activeTab === "platform" && (
        <form
          onSubmit={handleSavePlatform}
          className="grid grid-cols-1 gap-6 lg:grid-cols-2"
        >
          <div className="space-y-4 rounded-2xl border border-[#e6eae7] bg-white p-5 sm:p-6">
            <h2 className="font-heading text-base font-bold text-[#152728]">
              Portal Identity &amp; Defaults
            </h2>

            <div>
              <label
                htmlFor="adm-portal-name"
                className="mb-1.5 block text-xs font-semibold text-[#152728]"
              >
                Platform Name
              </label>
              <input
                id="adm-portal-name"
                type="text"
                value={platform.portalName}
                onChange={(e) =>
                  setPlatform({ ...platform, portalName: e.target.value })
                }
                className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
              />
            </div>

            <div>
              <label
                htmlFor="adm-support-email"
                className="mb-1.5 block text-xs font-semibold text-[#152728]"
              >
                Official Support Email
              </label>
              <input
                id="adm-support-email"
                type="email"
                value={platform.supportEmail}
                onChange={(e) =>
                  setPlatform({ ...platform, supportEmail: e.target.value })
                }
                className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
              />
            </div>

            <div>
              <label
                htmlFor="adm-page-size"
                className="mb-1.5 block text-xs font-semibold text-[#152728]"
              >
                Default Table Pagination Size
              </label>
              <select
                id="adm-page-size"
                value={platform.defaultPageSize}
                onChange={(e) =>
                  setPlatform({ ...platform, defaultPageSize: e.target.value })
                }
                className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm font-semibold text-[#152728] outline-none focus:border-[#d6ad39]"
              >
                <option value="6">6 rows per page</option>
                <option value="10">10 rows per page</option>
                <option value="15">15 rows per page</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col justify-between space-y-4 rounded-2xl border border-[#e6eae7] bg-white p-5 sm:p-6">
            <div className="space-y-3">
              <h2 className="font-heading text-base font-bold text-[#152728]">
                Lifecycle &amp; Availability
              </h2>

              <AdminToggle
                title="Auto-Archive Closed Scholarships"
                description="Automatically move scholarships past closing date into Closed status after 48 hours."
                checked={platform.autoArchiveClosed}
                onChange={(val) =>
                  setPlatform({ ...platform, autoArchiveClosed: val })
                }
              />

              <AdminToggle
                title="Student Maintenance Mode"
                description="Temporarily pause new student applications during scheduled database maintenance."
                checked={platform.maintenanceMode}
                onChange={(val) =>
                  setPlatform({ ...platform, maintenanceMode: val })
                }
              />
            </div>

            <div className="flex justify-end border-t border-[#edf0ed] pt-4">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[#ffca43] px-5 py-2.5 text-xs font-bold text-[#152728] transition hover:bg-[#f5b91e]"
              >
                <Save size={15} />
                Save General Settings
              </button>
            </div>
          </div>
        </form>
      )}

      {activeTab === "ai" && (
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4 rounded-2xl border border-[#e6eae7] bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Sliders size={17} className="text-[#a47a13]" />
              <h2 className="font-heading text-base font-bold text-[#152728]">
                Verification &amp; Rule Engine Controls
              </h2>
            </div>

            <div className="rounded-xl bg-[#f7f8f6] p-4">
              <div className="mb-2 flex items-center justify-between text-xs">
                <label
                  htmlFor="ai-threshold"
                  className="font-bold text-[#152728]"
                >
                  Batch Auto-Verify AI Confidence Threshold
                </label>
                <span className="rounded-full bg-[#152728] px-2.5 py-0.5 font-bold text-[#ffca43]">
                  {aiConfig.autoVerifyThreshold}%+
                </span>
              </div>
              <input
                id="ai-threshold"
                type="range"
                min="80"
                max="99"
                value={aiConfig.autoVerifyThreshold}
                onChange={(e) =>
                  setAiConfig({
                    ...aiConfig,
                    autoVerifyThreshold: Number(e.target.value),
                  })
                }
                className="w-full accent-[#152728]"
              />
              <p className="mt-1.5 text-[11px] text-[#697a79]">
                Records scoring above this threshold qualify for 1-click batch
                verification in Document Review and Data Verification.
              </p>
            </div>

            <AdminToggle
              title="Strict Eligibility Rule Enforcement"
              description="Require exact percentage and family income ceiling match before recommending scholarships."
              checked={aiConfig.strictEligibilityGate}
              onChange={(val) =>
                setAiConfig({ ...aiConfig, strictEligibilityGate: val })
              }
            />

            <AdminToggle
              title="Mandatory Partner KYC Before Publishing"
              description="Prevent unverified private/NGO providers from publishing live scholarships."
              checked={aiConfig.requireProviderKyc}
              onChange={(val) =>
                setAiConfig({ ...aiConfig, requireProviderKyc: val })
              }
            />
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#152728] via-[#102227] to-[#0f2028] p-5 text-white sm:p-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[#ffca43]">
                <Bot size={18} />
                <h2 className="font-heading text-base font-bold">
                  Crawler &amp; Sync Cadence
                </h2>
              </div>
              <p className="text-xs leading-5 text-white/70">
                Choose how frequently ScholarPath AI checks official government
                and CSR portals for deadline changes.
              </p>

              <div className="space-y-2">
                {["Every 6 Hours", "Daily", "Weekly"].map((freq) => (
                  <button
                    key={freq}
                    type="button"
                    onClick={() =>
                      setAiConfig({ ...aiConfig, crawlerSyncFrequency: freq })
                    }
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold transition ${
                      aiConfig.crawlerSyncFrequency === freq
                        ? "bg-[#ffca43] text-[#152728]"
                        : "bg-white/[0.08] text-white/80 hover:bg-white/15"
                    }`}
                  >
                    <span>{freq}</span>
                    {aiConfig.crawlerSyncFrequency === freq && (
                      <span className="text-[10px] font-bold">Active</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleSaveAi}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#ffca43] py-2.5 text-xs font-bold text-[#152728] transition hover:bg-[#ffd66c]"
            >
              <Save size={15} />
              Save AI Policy
            </button>
          </div>
        </section>
      )}

      {activeTab === "security" && (
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <form
            onSubmit={handleSavePassword}
            className="space-y-4 rounded-2xl border border-[#e6eae7] bg-white p-5 sm:p-6"
          >
            <h2 className="font-heading text-base font-bold text-[#152728]">
              Administrator Credentials
            </h2>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="adm-name"
                  className="mb-1 block text-xs font-semibold text-[#152728]"
                >
                  Admin Display Name
                </label>
                <input
                  id="adm-name"
                  type="text"
                  value={security.adminName}
                  onChange={(e) =>
                    setSecurity({ ...security, adminName: e.target.value })
                  }
                  className="h-10 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3 text-xs text-[#152728]"
                />
              </div>
              <div>
                <label
                  htmlFor="adm-email"
                  className="mb-1 block text-xs font-semibold text-[#152728]"
                >
                  Admin Email
                </label>
                <input
                  id="adm-email"
                  type="email"
                  value={security.adminEmail}
                  onChange={(e) =>
                    setSecurity({ ...security, adminEmail: e.target.value })
                  }
                  className="h-10 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3 text-xs text-[#152728]"
                />
              </div>
            </div>

            <div className="space-y-3 border-t border-[#edf0ed] pt-4">
              <p className="text-xs font-bold text-[#152728]">
                Rotate Admin Password
              </p>
              <input
                type={showPwd ? "text" : "password"}
                value={security.currentPassword}
                onChange={(e) =>
                  setSecurity({ ...security, currentPassword: e.target.value })
                }
                placeholder="Current password"
                aria-label="Current admin password"
                className="h-10 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3 text-xs text-[#152728]"
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type={showPwd ? "text" : "password"}
                  value={security.newPassword}
                  onChange={(e) =>
                    setSecurity({ ...security, newPassword: e.target.value })
                  }
                  placeholder="New password (8+ chars)"
                  aria-label="New admin password"
                  className="h-10 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3 text-xs text-[#152728]"
                />
                <div className="relative">
                  <input
                    type={showPwd ? "text" : "password"}
                    value={security.confirmPassword}
                    onChange={(e) =>
                      setSecurity({
                        ...security,
                        confirmPassword: e.target.value,
                      })
                    }
                    placeholder="Confirm password"
                    aria-label="Confirm admin password"
                    className="h-10 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3 pr-9 text-xs text-[#152728]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd((p) => !p)}
                    aria-label={showPwd ? "Hide passwords" : "Show passwords"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8b9997]"
                  >
                    {showPwd ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                className="rounded-xl bg-[#152728] px-4 py-2 text-xs font-bold text-[#ffca43] hover:bg-[#203c3d]"
              >
                Update Password
              </button>
            </div>
          </form>

          <div className="space-y-4 rounded-2xl border border-[#e6eae7] bg-white p-5 sm:p-6">
            <h2 className="font-heading text-base font-bold text-[#152728]">
              Security Policies &amp; Sessions
            </h2>

            <AdminToggle
              title="Enforce 2FA for All Admins & Reviewers"
              description="Require two-factor authentication before accessing document audit or payout controls."
              checked={security.enforceTwoFactor}
              onChange={(val) =>
                setSecurity({ ...security, enforceTwoFactor: val })
              }
            />

            <div>
              <label
                htmlFor="adm-retention"
                className="mb-1.5 block text-xs font-semibold text-[#152728]"
              >
                Verification Audit Log Retention
              </label>
              <select
                id="adm-retention"
                value={security.auditRetention}
                onChange={(e) =>
                  setSecurity({ ...security, auditRetention: e.target.value })
                }
                className="h-10 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3 text-xs font-semibold text-[#152728]"
              >
                <option value="90 Days">90 Days</option>
                <option value="180 Days">180 Days</option>
                <option value="1 Year">1 Year</option>
              </select>
            </div>

            <div className="rounded-xl border border-[#e6eae7] bg-[#fafcfb] p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-xs">
                  <Laptop size={16} className="text-[#152728]" />
                  <div>
                    <p className="font-bold text-[#152728]">
                      Admin Console • Windows Chrome
                    </p>
                    <p className="text-[11px] text-[#8b9997]">
                      Active session • admin@scholarpath.ai
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    toast.success("Revoked all other admin sessions.")
                  }
                  className="rounded-lg border border-[#e6eae7] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#697a79] hover:text-[#152728]"
                >
                  Revoke Others
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {activeTab === "alerts" && (
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-3 rounded-2xl border border-[#e6eae7] bg-white p-5 sm:p-6">
            <h2 className="font-heading text-base font-bold text-[#152728]">
              Admin Notification Triggers
            </h2>

            <AdminToggle
              title="New Provider Onboarding Alert"
              description="Notify admins when a new foundation or CSR partner submits KYC documents."
              checked={alerts.newProviderAlert}
              onChange={(val) =>
                setAlerts({ ...alerts, newProviderAlert: val })
              }
            />
            <AdminToggle
              title="Flagged Queue Spike Alert"
              description="Alert when flagged verification records exceed 10 items in the queue."
              checked={alerts.flaggedQueueAlert}
              onChange={(val) =>
                setAlerts({ ...alerts, flaggedQueueAlert: val })
              }
            />
            <AdminToggle
              title="Crawler Sync Failure Alert"
              description="Notify immediately if a government scholarship portal sync returns an error."
              checked={alerts.crawlerErrorAlert}
              onChange={(val) =>
                setAlerts({ ...alerts, crawlerErrorAlert: val })
              }
            />
            <AdminToggle
              title="Daily Operations Summary"
              description="Receive an evening report of verified documents, new applicants, and expiring deadlines."
              checked={alerts.dailyOpsDigest}
              onChange={(val) =>
                setAlerts({ ...alerts, dailyOpsDigest: val })
              }
            />

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => toast.success("Admin alert rules saved.")}
                className="inline-flex items-center gap-2 rounded-xl bg-[#ffca43] px-5 py-2.5 text-xs font-bold text-[#152728] hover:bg-[#f5b91e]"
              >
                <Save size={15} />
                Save Alert Rules
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-rose-200 bg-rose-50/60 p-6">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-100 text-rose-700">
                <LogOut size={20} />
              </div>
              <h2 className="mt-4 font-heading text-lg font-bold text-[#152728]">
                End Admin Session
              </h2>
              <p className="mt-2 text-xs leading-5 text-[#697a79]">
                Sign out of the ScholarPath AI Admin Control Center and return
                to the public portal.
              </p>
            </div>

            <button
              type="button"
              onClick={handleSignOut}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 py-3 text-xs font-bold text-white transition hover:bg-rose-700"
            >
              <LogOut size={15} />
              Sign Out of Admin Portal
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

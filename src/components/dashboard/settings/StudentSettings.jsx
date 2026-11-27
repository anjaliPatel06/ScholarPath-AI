"use client";

import { useState } from "react";
import { toast } from "react-hot-toast";
import { useAuth } from "@/context/AuthContext";
import {
  Bell,
  Check,
  Download,
  Eye,
  EyeOff,
  GraduationCap,
  Laptop,
  LockKeyhole,
  LogOut,
  Save,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";

const tabs = [
  { id: "profile", label: "Profile & Academic", icon: UserRound },
  { id: "matching", label: "AI Matching & Alerts", icon: Sparkles },
  { id: "security", label: "Security & Privacy", icon: LockKeyhole },
  { id: "session", label: "Data & Sign Out", icon: LogOut },
];

function ToggleRow({ title, description, checked, onChange }) {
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
            checked
              ? "translate-x-6 bg-[#ffca43]"
              : "translate-x-1 bg-white"
          }`}
        />
      </button>
    </div>
  );
}

export default function StudentSettings({ user }) {
  const { user: authUser, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("profile");

  const [profile, setProfile] = useState({
    name: authUser?.full_name || user?.name || "Anjali Patel",
    email: authUser?.email || user?.email || "student@example.com",
    phone: "+91 98260 11450",
    state: "Madhya Pradesh",
    educationLevel: "Undergraduate",
    course: "B.Tech Computer Science",
    percentage: "86.4",
    incomeBracket: "₹1–2.5 lakh",
  });

  const [matching, setMatching] = useState({
    minMatchScore: 75,
    preferredCategories: ["Government", "CSR", "Private"],
    smartMatchAlerts: true,
    deadlineReminders: true,
    vaultExpiryAlerts: true,
    weeklyDigest: false,
  });

  const [security, setSecurity] = useState({
    twoFactor: true,
    shareWithVerifiedProviders: true,
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPwd, setShowPwd] = useState(false);

  const toggleCategory = (cat) => {
    setMatching((prev) => {
      const exists = prev.preferredCategories.includes(cat);
      const next = exists
        ? prev.preferredCategories.filter((c) => c !== cat)
        : [...prev.preferredCategories, cat];
      return { ...prev, preferredCategories: next };
    });
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    toast.success("Student profile & academic preferences saved.");
  };

  const handleSaveMatching = () => {
    toast.success("AI matching threshold & notification alerts updated.");
  };

  const handleUpdatePassword = (e) => {
    e.preventDefault();
    if (!security.currentPassword || security.newPassword.length < 8) {
      toast.error("New password must be at least 8 characters.");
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
    toast.success("Password updated securely.");
  };

  const handleDownloadData = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      profile,
      matching,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "scholarpath-student-settings.json";
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Downloaded your profile preferences.");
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
    toast.success("Signed out of ScholarPath AI.");
  };

  const initials = profile.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();

  return (
    <div className="mx-auto max-w-[1360px] space-y-6 pb-8">
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-[#e6eae7] bg-white p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#152728] font-heading text-lg font-bold text-[#ffca43]">
            {initials || "SP"}
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff5d9] px-2.5 py-0.5 text-[10px] font-bold text-[#a47a13]">
              <GraduationCap size={12} />
              STUDENT ACCOUNT
            </span>
            <h1 className="mt-1 font-heading text-2xl font-bold text-[#152728]">
              Account Settings
            </h1>
            <p className="mt-0.5 text-xs text-[#697a79]">
              Manage your academic profile, AI scholarship match alerts,
              privacy, and session.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700 transition hover:bg-rose-100"
        >
          <LogOut size={15} />
          Sign Out
        </button>
      </section>

      {/* Vertical Settings Rail + Content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="rounded-2xl border border-[#e6eae7] bg-white p-3 lg:sticky lg:top-[96px] lg:self-start">
          <nav aria-label="Student settings sections" className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left text-xs font-semibold transition ${
                    active
                      ? "bg-[#152728] text-[#ffca43] shadow-xs"
                      : "text-[#697a79] hover:bg-[#f7f8f6] hover:text-[#152728]"
                  }`}
                >
                  <Icon size={16} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-4 rounded-xl bg-[#f7f8f6] p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#152728]">
              <ShieldCheck size={15} className="text-emerald-600" />
              Profile Verified
            </div>
            <p className="mt-1 text-[11px] leading-4 text-[#697a79]">
              Your academic data helps calculate accurate Win Scores across
              eligible scholarships.
            </p>
          </div>
        </aside>

        {/* Active Panel */}
        <section className="rounded-2xl border border-[#e6eae7] bg-white p-5 sm:p-7">
          {activeTab === "profile" && (
            <form onSubmit={handleSaveProfile} className="space-y-5">
              <div className="border-b border-[#edf0ed] pb-4">
                <h2 className="font-heading text-lg font-bold text-[#152728]">
                  Personal &amp; Academic Details
                </h2>
                <p className="mt-1 text-xs text-[#697a79]">
                  Keep your academic credentials current for automated
                  eligibility checks.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="st-name"
                    className="mb-1.5 block text-xs font-semibold text-[#152728]"
                  >
                    Full Name
                  </label>
                  <input
                    id="st-name"
                    type="text"
                    value={profile.name}
                    onChange={(e) =>
                      setProfile({ ...profile, name: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="st-email"
                    className="mb-1.5 block text-xs font-semibold text-[#152728]"
                  >
                    Email Address
                  </label>
                  <input
                    id="st-email"
                    type="email"
                    value={profile.email}
                    onChange={(e) =>
                      setProfile({ ...profile, email: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="st-phone"
                    className="mb-1.5 block text-xs font-semibold text-[#152728]"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="st-phone"
                    type="tel"
                    value={profile.phone}
                    onChange={(e) =>
                      setProfile({ ...profile, phone: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="st-state"
                    className="mb-1.5 block text-xs font-semibold text-[#152728]"
                  >
                    Domicile State
                  </label>
                  <select
                    id="st-state"
                    value={profile.state}
                    onChange={(e) =>
                      setProfile({ ...profile, state: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
                  >
                    <option value="Madhya Pradesh">Madhya Pradesh</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Rajasthan">Rajasthan</option>
                    <option value="Uttar Pradesh">Uttar Pradesh</option>
                    <option value="Gujarat">Gujarat</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="st-edu"
                    className="mb-1.5 block text-xs font-semibold text-[#152728]"
                  >
                    Education Level
                  </label>
                  <select
                    id="st-edu"
                    value={profile.educationLevel}
                    onChange={(e) =>
                      setProfile({ ...profile, educationLevel: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
                  >
                    <option value="Undergraduate">Undergraduate</option>
                    <option value="Postgraduate">Postgraduate</option>
                    <option value="Doctoral">Doctoral</option>
                    <option value="Diploma / ITI">Diploma / ITI</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="st-course"
                    className="mb-1.5 block text-xs font-semibold text-[#152728]"
                  >
                    Course / Stream
                  </label>
                  <input
                    id="st-course"
                    type="text"
                    value={profile.course}
                    onChange={(e) =>
                      setProfile({ ...profile, course: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="st-pct"
                    className="mb-1.5 block text-xs font-semibold text-[#152728]"
                  >
                    Latest Academic Score (%)
                  </label>
                  <input
                    id="st-pct"
                    type="number"
                    step="0.1"
                    min="0"
                    max="100"
                    value={profile.percentage}
                    onChange={(e) =>
                      setProfile({ ...profile, percentage: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="st-income"
                    className="mb-1.5 block text-xs font-semibold text-[#152728]"
                  >
                    Annual Family Income
                  </label>
                  <select
                    id="st-income"
                    value={profile.incomeBracket}
                    onChange={(e) =>
                      setProfile({ ...profile, incomeBracket: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
                  >
                    <option value="Below ₹1 lakh">Below ₹1 lakh</option>
                    <option value="₹1–2.5 lakh">₹1–2.5 lakh</option>
                    <option value="₹2.5–5 lakh">₹2.5–5 lakh</option>
                    <option value="₹5–8 lakh">₹5–8 lakh</option>
                    <option value="Above ₹8 lakh">Above ₹8 lakh</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end border-t border-[#edf0ed] pt-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#ffca43] px-5 py-2.5 text-xs font-bold text-[#152728] transition hover:bg-[#f5b91e]"
                >
                  <Save size={15} />
                  Save Profile Changes
                </button>
              </div>
            </form>
          )}

          {activeTab === "matching" && (
            <div className="space-y-5">
              <div className="border-b border-[#edf0ed] pb-4">
                <h2 className="font-heading text-lg font-bold text-[#152728]">
                  AI Matching &amp; Notification Alerts
                </h2>
                <p className="mt-1 text-xs text-[#697a79]">
                  Customize scholarship alert thresholds and deadline nudges.
                </p>
              </div>

              <div className="rounded-xl bg-[#f7f8f6] p-4">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <label
                    htmlFor="match-threshold"
                    className="font-bold text-[#152728]"
                  >
                    Minimum AI Match Score for Alerts
                  </label>
                  <span className="rounded-full bg-[#152728] px-2.5 py-0.5 font-bold text-[#ffca43]">
                    {matching.minMatchScore}%+
                  </span>
                </div>
                <input
                  id="match-threshold"
                  type="range"
                  min="50"
                  max="95"
                  step="5"
                  value={matching.minMatchScore}
                  onChange={(e) =>
                    setMatching({
                      ...matching,
                      minMatchScore: Number(e.target.value),
                    })
                  }
                  className="w-full accent-[#152728]"
                />
              </div>

              <div>
                <p className="mb-2.5 text-xs font-semibold text-[#152728]">
                  Preferred Scholarship Categories
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Government", "Private", "NGO", "CSR"].map((cat) => {
                    const selected = matching.preferredCategories.includes(cat);
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => toggleCategory(cat)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                          selected
                            ? "border-[#152728] bg-[#152728] text-[#ffca43]"
                            : "border-[#e6eae7] bg-white text-[#697a79]"
                        }`}
                      >
                        {selected && <Check size={12} />}
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3">
                <ToggleRow
                  title="Smart Scholarship Match Alerts"
                  description="Receive instant alerts when a newly published scholarship exceeds your match threshold."
                  checked={matching.smartMatchAlerts}
                  onChange={(val) =>
                    setMatching({ ...matching, smartMatchAlerts: val })
                  }
                />
                <ToggleRow
                  title="Deadline Countdown Reminders"
                  description="Get notified 7 days and 24 hours before saved scholarships close."
                  checked={matching.deadlineReminders}
                  onChange={(val) =>
                    setMatching({ ...matching, deadlineReminders: val })
                  }
                />
                <ToggleRow
                  title="Document Vault Verification Alerts"
                  description="Notify immediately when an admin approves or requests a re-upload on your documents."
                  checked={matching.vaultExpiryAlerts}
                  onChange={(val) =>
                    setMatching({ ...matching, vaultExpiryAlerts: val })
                  }
                />
                <ToggleRow
                  title="Weekly Win-Score Digest"
                  description="Receive a Sunday summary with actionable steps to improve your Win Score."
                  checked={matching.weeklyDigest}
                  onChange={(val) =>
                    setMatching({ ...matching, weeklyDigest: val })
                  }
                />
              </div>

              <div className="flex justify-end border-t border-[#edf0ed] pt-4">
                <button
                  type="button"
                  onClick={handleSaveMatching}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#ffca43] px-5 py-2.5 text-xs font-bold text-[#152728] transition hover:bg-[#f5b91e]"
                >
                  <Bell size={15} />
                  Save Alert Preferences
                </button>
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="space-y-6">
              <div className="border-b border-[#edf0ed] pb-4">
                <h2 className="font-heading text-lg font-bold text-[#152728]">
                  Security &amp; Privacy
                </h2>
                <p className="mt-1 text-xs text-[#697a79]">
                  Protect your account credentials and control provider data
                  visibility.
                </p>
              </div>

              <form onSubmit={handleUpdatePassword} className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#8b9997]">
                  Update Password
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="relative">
                    <input
                      type={showPwd ? "text" : "password"}
                      value={security.currentPassword}
                      onChange={(e) =>
                        setSecurity({
                          ...security,
                          currentPassword: e.target.value,
                        })
                      }
                      placeholder="Current password"
                      aria-label="Current password"
                      className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 pr-10 text-xs text-[#152728] outline-none focus:border-[#d6ad39]"
                    />
                  </div>
                  <input
                    type={showPwd ? "text" : "password"}
                    value={security.newPassword}
                    onChange={(e) =>
                      setSecurity({ ...security, newPassword: e.target.value })
                    }
                    placeholder="New password (8+ chars)"
                    aria-label="New password"
                    className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-xs text-[#152728] outline-none focus:border-[#d6ad39]"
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
                      placeholder="Confirm new password"
                      aria-label="Confirm new password"
                      className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 pr-10 text-xs text-[#152728] outline-none focus:border-[#d6ad39]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPwd((p) => !p)}
                      aria-label={showPwd ? "Hide passwords" : "Show passwords"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8b9997]"
                    >
                      {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>
                <button
                  type="submit"
                  className="rounded-xl bg-[#152728] px-4 py-2 text-xs font-bold text-[#ffca43] transition hover:bg-[#203c3d]"
                >
                  Change Password
                </button>
              </form>

              <div className="space-y-3 border-t border-[#edf0ed] pt-5">
                <ToggleRow
                  title="Two-Factor Verification (OTP)"
                  description="Require an email or SMS verification code when signing in from a new device."
                  checked={security.twoFactor}
                  onChange={(val) =>
                    setSecurity({ ...security, twoFactor: val })
                  }
                />
                <ToggleRow
                  title="Share Profile with Verified Providers"
                  description="Allow KYC-verified scholarship partners to pre-screen your eligibility."
                  checked={security.shareWithVerifiedProviders}
                  onChange={(val) =>
                    setSecurity({
                      ...security,
                      shareWithVerifiedProviders: val,
                    })
                  }
                />
              </div>

              <div className="rounded-xl border border-[#e6eae7] bg-[#fafcfb] p-4">
                <p className="text-xs font-bold text-[#152728]">
                  Active Sessions
                </p>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5">
                    <Laptop size={16} className="text-[#152728]" />
                    <div>
                      <p className="font-semibold text-[#152728]">
                        Chrome on Windows • Current Device
                      </p>
                      <p className="text-[11px] text-[#8b9997]">
                        Active now • Bhopal, IN
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                    Current
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === "session" && (
            <div className="space-y-5">
              <div className="border-b border-[#edf0ed] pb-4">
                <h2 className="font-heading text-lg font-bold text-[#152728]">
                  Data Export &amp; Session Control
                </h2>
                <p className="mt-1 text-xs text-[#697a79]">
                  Download your personal settings or sign out of your ScholarPath
                  AI student account.
                </p>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#e6eae7] bg-[#fafcfb] p-5 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-sm font-bold text-[#152728]">
                    Export Personal Preferences
                  </h3>
                  <p className="mt-1 text-xs text-[#697a79]">
                    Download a JSON snapshot of your academic profile and alert
                    settings.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleDownloadData}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#e6eae7] bg-white px-4 py-2.5 text-xs font-bold text-[#152728] hover:border-[#ffca43]"
                >
                  <Download size={14} />
                  Download JSON
                </button>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-rose-200 bg-rose-50/60 p-5 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-rose-100 p-2.5 text-rose-700">
                    <ShieldAlert size={18} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#152728]">
                      Sign Out of This Session
                    </h3>
                    <p className="mt-1 text-xs text-[#697a79]">
                      End your current student session and return to the
                      ScholarPath AI landing page.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-rose-700"
                >
                  <LogOut size={14} />
                  Sign Out Now
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

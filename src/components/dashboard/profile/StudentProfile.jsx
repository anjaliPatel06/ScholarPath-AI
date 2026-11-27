"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "react-hot-toast";
import { useAuth } from "@/context/AuthContext";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Clock3,
  Download,
  FileWarning,
  GraduationCap,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Plus,
  Save,
  Settings,
  ShieldCheck,
  Sparkles,
  Trophy,
  UserRound,
  Wallet,
  X,
} from "lucide-react";

const readinessItems = [
  {
    label: "Aadhaar Card Verified",
    status: "done",
    href: "/dashboard/documents",
  },
  {
    label: "10th Marksheet Verified",
    status: "done",
    href: "/dashboard/documents",
  },
  {
    label: "Income Certificate Under Review",
    status: "pending",
    href: "/dashboard/documents",
  },
  {
    label: "Passport Size Photo Missing",
    status: "missing",
    href: "/dashboard/documents",
  },
];

export default function StudentProfile({ user }) {
  const { user: authUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [newInterest, setNewInterest] = useState("");
  const [interests, setInterests] = useState([
    "STEM & Engineering",
    "Merit Based",
    "Women in Tech",
    "State Schemes",
    "Need Based",
  ]);

  const [profile, setProfile] = useState({
    fullName:
      authUser?.full_name ||
      (user?.name === "Anjali" ? "Anjali Patel" : user?.name || "Anjali Patel"),
    email: authUser?.email || user?.email || "student@example.com",
    phone: "+91 98260 11450",
    dob: "2005-08-14",
    gender: "Female",
    state: "Madhya Pradesh",
    city: "Bhopal",
    category: "OBC",
    institution: "Maulana Azad National Institute of Technology",
    educationLevel: "Undergraduate",
    course: "B.Tech Computer Science",
    currentYear: "3rd Year",
    percentage: "86.4",
    class12Score: "91.2",
    annualIncome: "₹1–2.5 lakh",
    familyOccupation: "Self Employed",
    bio: "Third-year Computer Science undergraduate focused on AI systems, accessible EdTech, and community coding mentorship.",
  });

  const initials = profile.fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();

  const handleSave = (e) => {
    e.preventDefault();
    setIsEditing(false);
    toast.success("Student profile updated successfully.");
  };

  const handleAddInterest = (e) => {
    e.preventDefault();
    const cleaned = newInterest.trim();
    if (!cleaned) return;
    if (interests.includes(cleaned)) {
      toast("Tag already added.");
      return;
    }
    setInterests((prev) => [...prev, cleaned]);
    setNewInterest("");
    toast.success(`Added "${cleaned}" to scholarship interests.`);
  };

  const handleRemoveInterest = (tag) => {
    setInterests((prev) => prev.filter((item) => item !== tag));
  };

  const handleDownloadDossier = () => {
    const blob = new Blob(
      [JSON.stringify({ ...profile, interests }, null, 2)],
      { type: "application/json" }
    );
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "scholarpath-student-profile.json";
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Downloaded student profile summary.");
  };

  return (
    <div className="mx-auto max-w-[1440px] space-y-6 pb-8">
      {/* Identity Card with Clean Cover & Non-Overlapping Name Row */}
      <section className="overflow-hidden rounded-[26px] border border-[#e6eae7] bg-white shadow-xs">
        <div className="relative h-24 bg-gradient-to-r from-[#152728] via-[#102227] to-[#16282b] sm:h-28">
          <div className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full border-[32px] border-white/[0.04]" />
          <div className="pointer-events-none absolute -bottom-12 right-24 h-40 w-40 rounded-full bg-[#ffca43]/15 blur-2xl" />
          <div className="relative z-10 flex justify-end p-4 sm:p-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ffca43]/30 bg-[#ffca43]/10 px-3 py-1 text-[11px] font-semibold text-[#ffca43]">
              <Sparkles size={12} />
              Scholar ID: STU-2026-842
            </span>
          </div>
        </div>

        <div className="relative z-10 bg-white px-5 pb-6 pt-3 sm:px-8 sm:pt-4">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
              <div className="-mt-12 flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-4 border-white bg-[#152728] font-heading text-2xl font-bold text-[#ffca43] shadow-md">
                {initials || "SP"}
              </div>
              <div className="pt-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-heading text-2xl font-bold text-[#152728]">
                    {profile.fullName}
                  </h1>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                    <ShieldCheck size={12} />
                    Verified Student
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-[#697a79] sm:text-sm">
                  {profile.course} • {profile.currentYear} •{" "}
                  {profile.institution}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleDownloadDossier}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 py-2.5 text-xs font-semibold text-[#152728] transition hover:bg-[#f2f5f2]"
              >
                <Download size={14} />
                Export Summary
              </button>

              <Link
                href="/dashboard/settings"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#e6eae7] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#697a79] transition hover:border-[#ffca43] hover:text-[#152728]"
              >
                <Settings size={14} />
                Settings
              </Link>

              <button
                type="button"
                onClick={() => setIsEditing((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#ffca43] px-4 py-2.5 text-xs font-bold text-[#152728] transition hover:bg-[#f5b91e]"
              >
                <Pencil size={14} />
                {isEditing ? "Cancel Edit" : "Edit Profile"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2-Column Dossier */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[340px_1fr]">
        {/* Left Sidebar Column */}
        <aside className="space-y-5">
          {/* Win Score & Profile Readiness */}
          <div className="rounded-2xl bg-gradient-to-br from-[#152728] via-[#102227] to-[#0f2028] p-5 text-white shadow-lg shadow-[#152728]/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#ffca43]">
                <Trophy size={18} />
                <h2 className="font-heading text-sm font-bold">
                  Scholarship Readiness
                </h2>
              </div>
              <Link
                href="/dashboard/win-score"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/75 hover:text-[#ffca43]"
              >
                Win Score
                <ArrowUpRight size={12} />
              </Link>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-white/[0.07] p-3.5">
              <div>
                <p className="text-[11px] text-white/60">Profile Strength</p>
                <p className="mt-1 font-heading text-2xl font-bold text-white">
                  92%
                </p>
              </div>
              <div>
                <p className="text-[11px] text-white/60">AI Win Score</p>
                <p className="mt-1 font-heading text-2xl font-bold text-[#ffca43]">
                  86/100
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2.5">
              {readinessItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center justify-between rounded-xl bg-white/[0.05] px-3 py-2 text-xs transition hover:bg-white/10"
                >
                  <span className="flex items-center gap-2 text-white/85">
                    {item.status === "done" ? (
                      <CheckCircle2 size={14} className="text-emerald-400" />
                    ) : item.status === "pending" ? (
                      <Clock3 size={14} className="text-[#ffca43]" />
                    ) : (
                      <FileWarning size={14} className="text-rose-400" />
                    )}
                    {item.label}
                  </span>
                  <ArrowUpRight size={12} className="text-white/50" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Contact Snapshot */}
          <div className="rounded-2xl border border-[#e6eae7] bg-white p-5">
            <h2 className="font-heading text-sm font-bold text-[#152728]">
              Contact &amp; Domicile
            </h2>

            <div className="mt-4 space-y-3 text-xs text-[#435451]">
              <p className="flex items-center gap-2.5">
                <Mail size={14} className="text-[#8b9997]" />
                <span className="truncate">{profile.email}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone size={14} className="text-[#8b9997]" />
                <span>{profile.phone}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin size={14} className="text-[#8b9997]" />
                <span>
                  {profile.city}, {profile.state}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Wallet size={14} className="text-[#8b9997]" />
                <span>Income: {profile.annualIncome}</span>
              </p>
            </div>
          </div>
        </aside>

        {/* Right Column: Academic & Personal Dossier + Interests */}
        <div className="space-y-6">
          <form
            onSubmit={handleSave}
            className="space-y-6 rounded-2xl border border-[#e6eae7] bg-white p-5 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#edf0ed] pb-4">
              <div>
                <h2 className="font-heading text-lg font-bold text-[#152728]">
                  Academic &amp; Personal Dossier
                </h2>
                <p className="mt-0.5 text-xs text-[#697a79]">
                  Used across Eligibility Checker, AI Match Score, and auto-fill
                  applications.
                </p>
              </div>
              {isEditing && (
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#152728] px-4 py-2 text-xs font-bold text-[#ffca43] hover:bg-[#203c3d]"
                >
                  <Save size={14} />
                  Save Changes
                </button>
              )}
            </div>

            {/* Bio */}
            <div>
              <label
                htmlFor="prof-bio"
                className="mb-1.5 block text-xs font-semibold text-[#152728]"
              >
                Student Bio / Statement Summary
              </label>
              {isEditing ? (
                <textarea
                  id="prof-bio"
                  rows={2}
                  value={profile.bio}
                  onChange={(e) =>
                    setProfile({ ...profile, bio: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] p-3 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
                />
              ) : (
                <p className="rounded-xl bg-[#f7f8f6] p-3.5 text-sm leading-6 text-[#435451]">
                  {profile.bio}
                </p>
              )}
            </div>

            {/* Academic Grid */}
            <div>
              <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8b9997]">
                <GraduationCap size={15} className="text-[#a47a13]" />
                Academic Record
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="prof-inst"
                    className="mb-1 block text-xs font-semibold text-[#697a79]"
                  >
                    Institution / University
                  </label>
                  <input
                    id="prof-inst"
                    type="text"
                    disabled={!isEditing}
                    value={profile.institution}
                    onChange={(e) =>
                      setProfile({ ...profile, institution: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm font-medium text-[#152728] disabled:bg-[#f7f8f6] disabled:text-[#435451]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="prof-course"
                    className="mb-1 block text-xs font-semibold text-[#697a79]"
                  >
                    Course / Degree
                  </label>
                  <input
                    id="prof-course"
                    type="text"
                    disabled={!isEditing}
                    value={profile.course}
                    onChange={(e) =>
                      setProfile({ ...profile, course: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm font-medium text-[#152728] disabled:bg-[#f7f8f6] disabled:text-[#435451]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="prof-level"
                    className="mb-1 block text-xs font-semibold text-[#697a79]"
                  >
                    Education Level &amp; Year
                  </label>
                  <input
                    id="prof-level"
                    type="text"
                    disabled={!isEditing}
                    value={`${profile.educationLevel} • ${profile.currentYear}`}
                    onChange={(e) =>
                      setProfile({ ...profile, currentYear: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm font-medium text-[#152728] disabled:bg-[#f7f8f6] disabled:text-[#435451]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="prof-pct"
                      className="mb-1 block text-xs font-semibold text-[#697a79]"
                    >
                      Current Score (%)
                    </label>
                    <input
                      id="prof-pct"
                      type="text"
                      disabled={!isEditing}
                      value={profile.percentage}
                      onChange={(e) =>
                        setProfile({ ...profile, percentage: e.target.value })
                      }
                      className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm font-bold text-[#152728] disabled:bg-[#f7f8f6]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="prof-12"
                      className="mb-1 block text-xs font-semibold text-[#697a79]"
                    >
                      Class 12 (%)
                    </label>
                    <input
                      id="prof-12"
                      type="text"
                      disabled={!isEditing}
                      value={profile.class12Score}
                      onChange={(e) =>
                        setProfile({ ...profile, class12Score: e.target.value })
                      }
                      className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm font-bold text-[#152728] disabled:bg-[#f7f8f6]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Personal & Financial Grid */}
            <div className="border-t border-[#edf0ed] pt-5">
              <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8b9997]">
                <UserRound size={15} className="text-[#a47a13]" />
                Personal &amp; Household Details
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="prof-cat"
                    className="mb-1 block text-xs font-semibold text-[#697a79]"
                  >
                    Category
                  </label>
                  <select
                    id="prof-cat"
                    disabled={!isEditing}
                    value={profile.category}
                    onChange={(e) =>
                      setProfile({ ...profile, category: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3 text-sm font-medium text-[#152728] disabled:bg-[#f7f8f6]"
                  >
                    <option value="General">General</option>
                    <option value="OBC">OBC</option>
                    <option value="SC">SC</option>
                    <option value="ST">ST</option>
                    <option value="EWS">EWS</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="prof-inc"
                    className="mb-1 block text-xs font-semibold text-[#697a79]"
                  >
                    Annual Income
                  </label>
                  <select
                    id="prof-inc"
                    disabled={!isEditing}
                    value={profile.annualIncome}
                    onChange={(e) =>
                      setProfile({ ...profile, annualIncome: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3 text-sm font-medium text-[#152728] disabled:bg-[#f7f8f6]"
                  >
                    <option value="Below ₹1 lakh">Below ₹1 lakh</option>
                    <option value="₹1–2.5 lakh">₹1–2.5 lakh</option>
                    <option value="₹2.5–5 lakh">₹2.5–5 lakh</option>
                    <option value="₹5–8 lakh">₹5–8 lakh</option>
                    <option value="Above ₹8 lakh">Above ₹8 lakh</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="prof-occ"
                    className="mb-1 block text-xs font-semibold text-[#697a79]"
                  >
                    Family Occupation
                  </label>
                  <input
                    id="prof-occ"
                    type="text"
                    disabled={!isEditing}
                    value={profile.familyOccupation}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        familyOccupation: e.target.value,
                      })
                    }
                    className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm font-medium text-[#152728] disabled:bg-[#f7f8f6]"
                  />
                </div>
              </div>
            </div>
          </form>

          {/* Scholarship Interests */}
          <section className="rounded-2xl border border-[#e6eae7] bg-white p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2">
                <Award size={17} className="text-[#a47a13]" />
                <h2 className="font-heading text-base font-bold text-[#152728]">
                  Scholarship Discovery Interests
                </h2>
              </div>

              <form onSubmit={handleAddInterest} className="flex gap-2">
                <input
                  type="text"
                  value={newInterest}
                  onChange={(e) => setNewInterest(e.target.value)}
                  placeholder="Add interest tag..."
                  aria-label="Add scholarship interest tag"
                  className="h-9 rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3 text-xs text-[#152728] outline-none focus:border-[#d6ad39]"
                />
                <button
                  type="submit"
                  className="inline-flex h-9 items-center gap-1 rounded-xl bg-[#152728] px-3 text-xs font-bold text-[#ffca43] hover:bg-[#203c3d]"
                >
                  <Plus size={14} />
                  Add
                </button>
              </form>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {interests.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e6eae7] bg-[#f7f8f6] px-3 py-1.5 text-xs font-semibold text-[#152728]"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveInterest(tag)}
                    aria-label={`Remove ${tag}`}
                    className="rounded-full p-0.5 text-[#8b9997] hover:bg-white hover:text-rose-600"
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

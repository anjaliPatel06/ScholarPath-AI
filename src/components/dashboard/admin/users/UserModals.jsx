"use client";

import { useState } from "react";
import {
  AlertTriangle,
  FileText,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Plus,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserRound,
  X,
} from "lucide-react";
import { useModalDialog } from "../shared/useModalDialog";
import { DIALOG_SURFACE_CLASS } from "../shared/adminHelpers";

function buildUserForm(initialData) {
  if (!initialData) {
    return {
      name: "",
      email: "",
      phone: "",
      role: "Student",
      state: "Madhya Pradesh",
      educationOrUnit: "",
      status: "Active",
    };
  }

  return {
    name: initialData.name || "",
    email: initialData.email || "",
    phone: initialData.phone || "",
    role: initialData.role || "Student",
    state: initialData.state || "Madhya Pradesh",
    educationOrUnit: initialData.educationOrUnit || "",
    status: initialData.status || "Active",
  };
}

function UserFormBody({ initialData, onCancel, onSave }) {
  const [form, setForm] = useState(() => buildUserForm(initialData));
  const [error, setError] = useState("");
  const isEditing = Boolean(initialData);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setError("Full name and email address are required.");
      return;
    }

    onSave({
      ...(initialData || {}),
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || "+91 98000 00000",
      role: form.role,
      state: form.state.trim() || "India",
      educationOrUnit:
        form.educationOrUnit.trim() ||
        (form.role === "Student"
          ? "Undergraduate Scholar"
          : "ScholarPath Operations"),
      status: form.status,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-h-[72vh] space-y-4 overflow-y-auto px-6 py-6 sm:px-8"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="usr-name"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Full Name *
          </label>
          <input
            id="usr-name"
            type="text"
            autoFocus
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Anjali Verma"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
          />
        </div>

        <div>
          <label
            htmlFor="usr-email"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Email Address *
          </label>
          <input
            id="usr-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="user@scholarpath.ai"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
          />
        </div>

        <div>
          <label
            htmlFor="usr-phone"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Phone Number
          </label>
          <input
            id="usr-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98260 00000"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
          />
        </div>

        <div>
          <label
            htmlFor="usr-role"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Platform Role
          </label>
          <select
            id="usr-role"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm font-medium text-[#152728] outline-none focus:border-[#d6ad39]"
          >
            <option value="Student">Student</option>
            <option value="Reviewer">Reviewer</option>
            <option value="Provider Admin">Provider Admin</option>
            <option value="Admin">Admin</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="usr-status"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Account Status
          </label>
          <select
            id="usr-status"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm font-medium text-[#152728] outline-none focus:border-[#d6ad39]"
          >
            <option value="Active">Active</option>
            <option value="Pending KYC">Pending KYC</option>
            <option value="Suspended">Suspended</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="usr-state"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            State / Region
          </label>
          <input
            id="usr-state"
            type="text"
            value={form.state}
            onChange={(e) => setForm({ ...form, state: e.target.value })}
            placeholder="e.g. Madhya Pradesh"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
          />
        </div>

        <div>
          <label
            htmlFor="usr-unit"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Course / Department
          </label>
          <input
            id="usr-unit"
            type="text"
            value={form.educationOrUnit}
            onChange={(e) =>
              setForm({ ...form, educationOrUnit: e.target.value })
            }
            placeholder="e.g. B.Tech CSE • 2nd Year"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
          />
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-600"
        >
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-[#edf0ed] pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full border border-[#e6eae7] px-5 py-2.5 text-xs font-semibold text-[#697a79] transition hover:bg-[#f7f8f6]"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-[#ffca43] px-6 py-2.5 text-xs font-bold text-[#152728] transition hover:bg-[#f5b91e]"
        >
          {isEditing ? <Save size={15} /> : <Plus size={15} />}
          {isEditing ? "Save User" : "Invite User"}
        </button>
      </div>
    </form>
  );
}

export function UserFormModal({ isOpen, initialData, onClose, onSave }) {
  const dialogRef = useModalDialog(isOpen, onClose);
  const isEditing = Boolean(initialData);

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: "any" }}
      aria-labelledby="user-form-title"
      className={`w-[calc(100%-2rem)] max-w-xl ${DIALOG_SURFACE_CLASS}`}
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-[#152728] via-[#102227] to-[#0f2028] px-6 py-6 text-white sm:px-8">
        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#ffca43]/15 blur-2xl" />
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ffca43]/30 bg-[#ffca43]/10 px-3 py-1 text-[11px] font-semibold text-[#ffca43]">
              <Sparkles size={12} />
              {isEditing ? "EDIT ACCOUNT" : "NEW USER INVITE"}
            </span>
            <h1
              id="user-form-title"
              className="mt-3 font-heading text-2xl font-bold"
            >
              {isEditing ? "Update User Account" : "Invite Platform User"}
            </h1>
            <p className="mt-1 text-xs text-white/65">
              Assign platform roles, verification status, and access permissions.
            </p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close user form"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 transition hover:bg-white/15 hover:text-[#ffca43]"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {isOpen && (
        <UserFormBody
          key={initialData?.id ?? "new"}
          initialData={initialData}
          onCancel={() => dialogRef.current?.close()}
          onSave={onSave}
        />
      )}
    </dialog>
  );
}

export function UserDetailsModal({ user, onClose, onEdit }) {
  const dialogRef = useModalDialog(Boolean(user), onClose);

  if (!user) {
    return (
      <dialog
        ref={dialogRef}
        {...{ closedby: "any" }}
        aria-labelledby="user-detail-title"
        className={DIALOG_SURFACE_CLASS}
      >
        <h1
          id="user-detail-title"
          className="absolute h-px w-px overflow-hidden whitespace-nowrap [clip-path:inset(50%)]"
        >
          User Details
        </h1>
      </dialog>
    );
  }

  const initials = user.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: "any" }}
      aria-labelledby="user-detail-title"
      className={`w-[calc(100%-2rem)] max-w-lg ${DIALOG_SURFACE_CLASS}`}
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-[#152728] via-[#102227] to-[#0f2028] px-6 py-6 text-white sm:px-7">
        <div className="relative flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#ffca43] font-heading text-base font-bold text-[#152728]">
              {initials}
            </div>
            <div>
              <span className="text-[11px] font-semibold text-white/60">
                {user.id} • {user.role}
              </span>
              <h1
                id="user-detail-title"
                className="mt-1 font-heading text-xl font-bold"
              >
                {user.name}
              </h1>
              <p className="mt-0.5 text-xs text-white/70">
                {user.educationOrUnit}
              </p>
            </div>
          </div>
          <button
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
            aria-label="Close user details"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 transition hover:bg-white/15 hover:text-[#ffca43]"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <div className="space-y-5 p-6 sm:p-7">
        <div className="grid grid-cols-3 gap-3 rounded-2xl bg-[#f7f8f6] p-4">
          <div>
            <p className="text-[11px] text-[#8b9997]">Applications</p>
            <p className="mt-1 flex items-center gap-1 font-heading text-lg font-bold text-[#152728]">
              <FileText size={14} className="text-[#697a79]" />
              {user.applicationsCount}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#8b9997]">Profile Score</p>
            <p className="mt-1 font-heading text-lg font-bold text-[#152728]">
              {user.profileCompletion}%
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#8b9997]">Last Active</p>
            <p className="mt-1 text-xs font-bold text-[#152728]">
              {user.lastActive}
            </p>
          </div>
        </div>

        <div className="space-y-2.5 rounded-xl border border-[#e6eae7] bg-[#fbfcfa] p-4 text-xs text-[#435451]">
          <p className="flex items-center gap-2">
            <Mail size={14} className="text-[#8b9997]" />
            {user.email}
          </p>
          <p className="flex items-center gap-2">
            <Phone size={14} className="text-[#8b9997]" />
            {user.phone}
          </p>
          <p className="flex items-center gap-2">
            <MapPin size={14} className="text-[#8b9997]" />
            {user.state}
          </p>
          <p className="flex items-center gap-2">
            <UserRound size={14} className="text-[#8b9997]" />
            Joined {user.joinedAt}
          </p>
          <p className="flex items-center gap-2">
            <ShieldCheck size={14} className="text-emerald-600" />
            Account status: <strong>{user.status}</strong>
          </p>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-[#edf0ed] pt-4">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="rounded-full border border-[#e6eae7] px-4 py-2 text-xs font-semibold text-[#697a79] transition hover:bg-[#f7f8f6]"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              dialogRef.current?.close();
              onEdit(user);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#152728] px-5 py-2 text-xs font-bold text-[#ffca43] transition hover:bg-[#203c3d]"
          >
            <Pencil size={13} />
            Edit Account
          </button>
        </div>
      </div>
    </dialog>
  );
}

export function UserDeleteModal({ user, onClose, onConfirm }) {
  const dialogRef = useModalDialog(Boolean(user), onClose);

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: "any" }}
      aria-labelledby="delete-user-title"
      className={`w-[calc(100%-2rem)] max-w-md p-6 ${DIALOG_SURFACE_CLASS}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
          <AlertTriangle size={22} />
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close confirmation dialog"
          className="rounded-full p-2 text-[#8b9997] transition hover:bg-[#f7f8f6]"
        >
          <X size={17} />
        </button>
      </div>

      <h1
        id="delete-user-title"
        className="mt-4 font-heading text-lg font-bold text-[#152728]"
      >
        Remove User Account?
      </h1>
      <p className="mt-2 text-xs leading-5 text-[#697a79]">
        Revoke access for{" "}
        <strong className="text-[#152728]">{user?.name}</strong> ({user?.id})?
        Consider suspending the account instead if you want to preserve audit
        history.
      </p>

      <div className="mt-6 flex items-center justify-end gap-2.5">
        <button
          type="button"
          autoFocus
          onClick={() => dialogRef.current?.close()}
          className="rounded-full border border-[#e6eae7] px-5 py-2.5 text-xs font-semibold text-[#152728] transition hover:bg-[#f7f8f6]"
        >
          Keep Account
        </button>
        <button
          type="button"
          onClick={() => user && onConfirm(user.id)}
          className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-rose-700"
        >
          <Trash2 size={14} />
          Remove User
        </button>
      </div>
    </dialog>
  );
}

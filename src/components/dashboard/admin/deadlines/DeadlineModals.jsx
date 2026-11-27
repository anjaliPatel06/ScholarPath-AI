"use client";

import { useState } from "react";
import {
  AlertTriangle,
  CalendarPlus,
  Plus,
  Save,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { useModalDialog } from "../shared/useModalDialog";
import { DIALOG_SURFACE_CLASS } from "../shared/adminHelpers";

function shiftIsoDate(dateStr, days) {
  const parts = (dateStr || "2026-12-31").split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;
  const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2] + days));
  return dt.toISOString().slice(0, 10);
}

function buildDeadlineForm(initialData) {
  if (!initialData) {
    return {
      scholarshipName: "",
      provider: "",
      category: "Government",
      openDate: "2026-11-26",
      deadline: "2027-01-15",
      status: "Upcoming",
      autoClose: true,
      extendedCount: 0,
    };
  }

  return {
    scholarshipName: initialData.scholarshipName || "",
    provider: initialData.provider || "",
    category: initialData.category || "Government",
    openDate: initialData.openDate || "2026-11-01",
    deadline: initialData.deadline || "2027-01-15",
    status: initialData.status || "Upcoming",
    autoClose: Boolean(initialData.autoClose),
    extendedCount: initialData.extendedCount || 0,
  };
}

function DeadlineFormBody({ initialData, onCancel, onSave }) {
  const [form, setForm] = useState(() => buildDeadlineForm(initialData));
  const [error, setError] = useState("");
  const isEditing = Boolean(initialData);

  const extendBy = (days) => {
    setForm((prev) => ({
      ...prev,
      deadline: shiftIsoDate(prev.deadline, days),
      status: "Extended",
      extendedCount: (prev.extendedCount || 0) + 1,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.scholarshipName.trim() || !form.provider.trim()) {
      setError("Please enter both scholarship name and provider.");
      return;
    }

    onSave({
      ...(initialData || {}),
      scholarshipName: form.scholarshipName.trim(),
      provider: form.provider.trim(),
      category: form.category,
      openDate: form.openDate,
      deadline: form.deadline,
      status: form.status,
      autoClose: form.autoClose,
      extendedCount: form.extendedCount,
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
            htmlFor="dl-scholarship"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Scholarship Program *
          </label>
          <input
            id="dl-scholarship"
            type="text"
            autoFocus
            required
            value={form.scholarshipName}
            onChange={(e) =>
              setForm({ ...form, scholarshipName: e.target.value })
            }
            placeholder="e.g. National Merit Scholarship"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="dl-provider"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Provider *
          </label>
          <input
            id="dl-provider"
            type="text"
            required
            value={form.provider}
            onChange={(e) => setForm({ ...form, provider: e.target.value })}
            placeholder="e.g. Ministry of Education"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
          />
        </div>

        <div>
          <label
            htmlFor="dl-category"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Category
          </label>
          <select
            id="dl-category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm font-medium text-[#152728] outline-none focus:border-[#d6ad39]"
          >
            <option value="Government">Government</option>
            <option value="Private">Private</option>
            <option value="NGO">NGO</option>
            <option value="CSR">CSR</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="dl-status"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Cycle Status
          </label>
          <select
            id="dl-status"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm font-medium text-[#152728] outline-none focus:border-[#d6ad39]"
          >
            <option value="Urgent">Urgent</option>
            <option value="Upcoming">Upcoming</option>
            <option value="Extended">Extended</option>
            <option value="Closed">Closed</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="dl-open"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Portal Open Date
          </label>
          <input
            id="dl-open"
            type="date"
            value={form.openDate}
            onChange={(e) => setForm({ ...form, openDate: e.target.value })}
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
          />
        </div>

        <div>
          <label
            htmlFor="dl-close"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Closing Deadline
          </label>
          <input
            id="dl-close"
            type="date"
            required
            value={form.deadline}
            onChange={(e) => setForm({ ...form, deadline: e.target.value })}
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
          />
        </div>
      </div>

      {/* Quick extend shortcuts */}
      <div className="rounded-xl bg-[#f7f8f6] p-4">
        <p className="mb-2 text-xs font-semibold text-[#152728]">
          Quick Deadline Extension
        </p>
        <div className="flex flex-wrap gap-2">
          {[7, 15, 30].map((days) => (
            <button
              key={days}
              type="button"
              onClick={() => extendBy(days)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e6eae7] bg-white px-3 py-1.5 text-xs font-semibold text-[#152728] transition hover:border-[#ffca43] hover:bg-[#fff7df]"
            >
              <CalendarPlus size={13} className="text-[#a47a13]" />+{days} Days
            </button>
          ))}
        </div>
      </div>

      <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#152728]">
        <input
          type="checkbox"
          checked={form.autoClose}
          onChange={(e) => setForm({ ...form, autoClose: e.target.checked })}
          className="h-4 w-4 accent-[#152728]"
        />
        Automatically lock student submissions at 11:59 PM on closing date
      </label>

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
          {isEditing ? "Update Schedule" : "Save Deadline"}
        </button>
      </div>
    </form>
  );
}

export function DeadlineFormModal({ isOpen, initialData, onClose, onSave }) {
  const dialogRef = useModalDialog(isOpen, onClose);
  const isEditing = Boolean(initialData);

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: "any" }}
      aria-labelledby="deadline-form-title"
      className={`w-[calc(100%-2rem)] max-w-xl ${DIALOG_SURFACE_CLASS}`}
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-[#152728] via-[#102227] to-[#0f2028] px-6 py-6 text-white sm:px-8">
        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#ffca43]/15 blur-2xl" />
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ffca43]/30 bg-[#ffca43]/10 px-3 py-1 text-[11px] font-semibold text-[#ffca43]">
              <Sparkles size={12} />
              {isEditing ? "ADJUST DEADLINE" : "NEW SCHEDULE"}
            </span>
            <h1
              id="deadline-form-title"
              className="mt-3 font-heading text-2xl font-bold"
            >
              {isEditing
                ? "Edit or Extend Deadline"
                : "Schedule Scholarship Deadline"}
            </h1>
            <p className="mt-1 text-xs text-white/65">
              Set opening/closing dates and automated submission lock rules.
            </p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close deadline form"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 transition hover:bg-white/15 hover:text-[#ffca43]"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {isOpen && (
        <DeadlineFormBody
          key={initialData?.id ?? "new"}
          initialData={initialData}
          onCancel={() => dialogRef.current?.close()}
          onSave={onSave}
        />
      )}
    </dialog>
  );
}

export function DeadlineDeleteModal({ deadlineItem, onClose, onConfirm }) {
  const dialogRef = useModalDialog(Boolean(deadlineItem), onClose);

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: "any" }}
      aria-labelledby="delete-deadline-title"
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
        id="delete-deadline-title"
        className="mt-4 font-heading text-lg font-bold text-[#152728]"
      >
        Remove Deadline Entry?
      </h1>
      <p className="mt-2 text-xs leading-5 text-[#697a79]">
        Remove schedule for{" "}
        <strong className="text-[#152728]">
          {deadlineItem?.scholarshipName}
        </strong>{" "}
        ({deadlineItem?.id}) from deadline alerts?
      </p>

      <div className="mt-6 flex items-center justify-end gap-2.5">
        <button
          type="button"
          autoFocus
          onClick={() => dialogRef.current?.close()}
          className="rounded-full border border-[#e6eae7] px-5 py-2.5 text-xs font-semibold text-[#152728] transition hover:bg-[#f7f8f6]"
        >
          Keep Schedule
        </button>
        <button
          type="button"
          onClick={() => deadlineItem && onConfirm(deadlineItem.id)}
          className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-rose-700"
        >
          <Trash2 size={14} />
          Remove
        </button>
      </div>
    </dialog>
  );
}

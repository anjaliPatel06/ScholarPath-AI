"use client";

import { useState } from "react";
import { X, Sparkles, Save, Plus, ShieldCheck, Star } from "lucide-react";
import { useModalDialog } from "./useModalDialog";

function buildInitialForm(initialData) {
  if (!initialData) {
    return {
      name: "",
      provider: "",
      category: "Government",
      level: "Undergraduate",
      amount: "",
      amountValue: "",
      deadline: "2027-01-31",
      status: "Active",
      description: "",
      eligibilitySummary: "",
      tagsText: "Merit Based, Tuition Support",
      verified: true,
      featured: false,
    };
  }

  return {
    name: initialData.name || "",
    provider: initialData.provider || "",
    category: initialData.category || "Government",
    level: initialData.level || "Undergraduate",
    amount: initialData.amount || "",
    amountValue: String(initialData.amountValue ?? ""),
    deadline: initialData.deadline || "2027-01-31",
    status: initialData.status || "Active",
    description: initialData.description || "",
    eligibilitySummary: initialData.eligibilitySummary || "",
    tagsText: (initialData.tags || []).join(", "),
    verified: Boolean(initialData.verified),
    featured: Boolean(initialData.featured),
  };
}

function ScholarshipFormBody({ initialData, onCancel, onSave }) {
  const [form, setForm] = useState(() => buildInitialForm(initialData));
  const [error, setError] = useState("");
  const isEditing = Boolean(initialData);

  const updateField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.provider.trim() || !form.amount.trim()) {
      setError("Please fill in scholarship title, provider, and award amount.");
      return;
    }

    const numericAmount =
      Number(String(form.amountValue).replace(/[^0-9.]/g, "")) ||
      Number(String(form.amount).replace(/[^0-9.]/g, "")) ||
      0;

    const tags = form.tagsText
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    onSave({
      ...(initialData || {}),
      name: form.name.trim(),
      provider: form.provider.trim(),
      category: form.category,
      level: form.level,
      amount: form.amount.trim(),
      amountValue: numericAmount,
      deadline: form.deadline,
      status: form.status,
      description:
        form.description.trim() ||
        "Financial assistance supporting deserving students across India.",
      eligibilitySummary:
        form.eligibilitySummary.trim() ||
        "Open to eligible full-time students meeting institutional criteria.",
      tags: tags.length > 0 ? tags : ["Merit Based"],
      verified: form.verified,
      featured: form.featured,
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
            htmlFor="sch-name"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Scholarship Title *
          </label>
          <input
            id="sch-name"
            type="text"
            autoFocus
            required
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="e.g. National STEM Excellence Fellowship"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none transition focus:border-[#d6ad39] focus:ring-4 focus:ring-[#ffca43]/15"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="sch-provider"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Provider / Organization *
          </label>
          <input
            id="sch-provider"
            type="text"
            required
            value={form.provider}
            onChange={(e) => updateField("provider", e.target.value)}
            placeholder="e.g. Ministry of Education / CSR Trust"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none transition focus:border-[#d6ad39] focus:ring-4 focus:ring-[#ffca43]/15"
          />
        </div>

        <div>
          <label
            htmlFor="sch-category"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Category
          </label>
          <select
            id="sch-category"
            value={form.category}
            onChange={(e) => updateField("category", e.target.value)}
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm font-medium text-[#152728] outline-none transition focus:border-[#d6ad39]"
          >
            <option value="Government">Government</option>
            <option value="Private">Private</option>
            <option value="NGO">NGO</option>
            <option value="CSR">CSR</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="sch-level"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Education Level
          </label>
          <select
            id="sch-level"
            value={form.level}
            onChange={(e) => updateField("level", e.target.value)}
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm font-medium text-[#152728] outline-none transition focus:border-[#d6ad39]"
          >
            <option value="Undergraduate">Undergraduate</option>
            <option value="Postgraduate">Postgraduate</option>
            <option value="Doctoral">Doctoral</option>
            <option value="Diploma / ITI">Diploma / ITI</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="sch-amount"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Award Display Label *
          </label>
          <input
            id="sch-amount"
            type="text"
            required
            value={form.amount}
            onChange={(e) => updateField("amount", e.target.value)}
            placeholder="e.g. ₹50,000 / yr"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none transition focus:border-[#d6ad39] focus:ring-4 focus:ring-[#ffca43]/15"
          />
        </div>

        <div>
          <label
            htmlFor="sch-amount-value"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Numeric Value (₹ for sorting)
          </label>
          <input
            id="sch-amount-value"
            type="number"
            min="0"
            value={form.amountValue}
            onChange={(e) => updateField("amountValue", e.target.value)}
            placeholder="e.g. 50000"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none transition focus:border-[#d6ad39] focus:ring-4 focus:ring-[#ffca43]/15"
          />
        </div>

        <div>
          <label
            htmlFor="sch-deadline"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Application Deadline
          </label>
          <input
            id="sch-deadline"
            type="date"
            required
            value={form.deadline}
            onChange={(e) => updateField("deadline", e.target.value)}
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none transition focus:border-[#d6ad39]"
          />
        </div>

        <div>
          <label
            htmlFor="sch-status"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Publishing Status
          </label>
          <select
            id="sch-status"
            value={form.status}
            onChange={(e) => updateField("status", e.target.value)}
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm font-medium text-[#152728] outline-none transition focus:border-[#d6ad39]"
          >
            <option value="Active">Active</option>
            <option value="Closing Soon">Closing Soon</option>
            <option value="Draft">Draft</option>
            <option value="Closed">Closed</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="sch-tags"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Tags (comma separated)
          </label>
          <input
            id="sch-tags"
            type="text"
            value={form.tagsText}
            onChange={(e) => updateField("tagsText", e.target.value)}
            placeholder="Merit Based, STEM, Need Based"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none transition focus:border-[#d6ad39] focus:ring-4 focus:ring-[#ffca43]/15"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="sch-eligibility"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Eligibility Summary
          </label>
          <input
            id="sch-eligibility"
            type="text"
            value={form.eligibilitySummary}
            onChange={(e) => updateField("eligibilitySummary", e.target.value)}
            placeholder="e.g. Minimum 75% marks; family income under ₹4 Lakh"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none transition focus:border-[#d6ad39] focus:ring-4 focus:ring-[#ffca43]/15"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="sch-description"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Description
          </label>
          <textarea
            id="sch-description"
            rows={3}
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
            placeholder="Brief overview of benefits, coverage, and selection process..."
            className="w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] p-3.5 text-sm text-[#152728] outline-none transition focus:border-[#d6ad39] focus:ring-4 focus:ring-[#ffca43]/15"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-3 rounded-xl bg-[#f7f8f6] p-3.5">
        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#152728]">
          <input
            type="checkbox"
            checked={form.verified}
            onChange={(e) => updateField("verified", e.target.checked)}
            className="h-4 w-4 accent-[#152728]"
          />
          <ShieldCheck size={15} className="text-emerald-600" />
          Verified Provider
        </label>

        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#152728]">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => updateField("featured", e.target.checked)}
            className="h-4 w-4 accent-[#ffca43]"
          />
          <Star size={15} className="text-[#d5a928]" />
          Highlight as Featured
        </label>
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
          className="rounded-full border border-[#e6eae7] px-5 py-2.5 text-xs font-semibold text-[#697a79] transition hover:bg-[#f7f8f6] hover:text-[#152728]"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-[#ffca43] px-6 py-2.5 text-xs font-bold text-[#152728] transition hover:bg-[#f5b91e]"
        >
          {isEditing ? <Save size={15} /> : <Plus size={15} />}
          {isEditing ? "Save Changes" : "Publish Scholarship"}
        </button>
      </div>
    </form>
  );
}

export default function ScholarshipFormModal({
  isOpen,
  initialData,
  onClose,
  onSave,
}) {
  const dialogRef = useModalDialog(isOpen, onClose);
  const isEditing = Boolean(initialData);

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: "any" }}
      aria-labelledby="scholarship-form-title"
      className="m-auto w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-[26px] border border-[#e6eae7] bg-white p-0 text-[#152728] shadow-2xl [&:modal]:overscroll-contain [&::backdrop]:overflow-hidden [&::backdrop]:overscroll-contain [&::backdrop]:bg-[#0b1718]/55 [&::backdrop]:backdrop-blur-[4px]"
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-[#152728] via-[#102227] to-[#0f2028] px-6 py-6 text-white sm:px-8">
        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#ffca43]/15 blur-2xl" />

        <div className="relative flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ffca43]/30 bg-[#ffca43]/10 px-3 py-1 text-[11px] font-semibold text-[#ffca43]">
              <Sparkles size={12} />
              {isEditing ? "EDIT SCHOLARSHIP" : "NEW SCHOLARSHIP"}
            </span>
            <h1
              id="scholarship-form-title"
              className="mt-3 font-heading text-2xl font-bold"
            >
              {isEditing ? "Update Scholarship Details" : "Add New Scholarship"}
            </h1>
            <p className="mt-1 text-xs text-white/65">
              Configure eligibility metadata, award value, and publishing status.
            </p>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close scholarship form"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 transition hover:bg-white/15 hover:text-[#ffca43]"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {isOpen && (
        <ScholarshipFormBody
          key={initialData?.id ?? "new"}
          initialData={initialData}
          onCancel={() => dialogRef.current?.close()}
          onSave={onSave}
        />
      )}
    </dialog>
  );
}

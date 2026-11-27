"use client";

import { useState } from "react";
import {
  AlertTriangle,
  BadgeCheck,
  Building2,
  ExternalLink,
  Mail,
  MapPin,
  Pencil,
  Plus,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserRound,
  X,
} from "lucide-react";
import { useModalDialog } from "../shared/useModalDialog";
import {
  categoryBadgeStyles,
  DIALOG_SURFACE_CLASS,
  OrgTypeIcon,
} from "../shared/adminHelpers";

function buildProviderForm(initialData) {
  if (!initialData) {
    return {
      name: "",
      type: "Private",
      contactPerson: "",
      email: "",
      website: "",
      location: "",
      activeScholarships: "1",
      totalFunding: "",
      totalFundingValue: "",
      trustScore: "90",
      status: "Pending Review",
      description: "",
    };
  }

  return {
    name: initialData.name || "",
    type: initialData.type || "Private",
    contactPerson: initialData.contactPerson || "",
    email: initialData.email || "",
    website: initialData.website || "",
    location: initialData.location || "",
    activeScholarships: String(initialData.activeScholarships ?? 1),
    totalFunding: initialData.totalFunding || "",
    totalFundingValue: String(initialData.totalFundingValue ?? ""),
    trustScore: String(initialData.trustScore ?? 90),
    status: initialData.status || "Verified",
    description: initialData.description || "",
  };
}

function ProviderFormBody({ initialData, onCancel, onSave }) {
  const [form, setForm] = useState(() => buildProviderForm(initialData));
  const [error, setError] = useState("");
  const isEditing = Boolean(initialData);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.contactPerson.trim()) {
      setError("Organization name, contact person, and email are required.");
      return;
    }

    const fundingValue =
      Number(String(form.totalFundingValue).replace(/[^0-9.]/g, "")) || 500000;

    onSave({
      ...(initialData || {}),
      name: form.name.trim(),
      type: form.type,
      contactPerson: form.contactPerson.trim(),
      email: form.email.trim(),
      website: form.website.trim() || "https://scholarpath.ai",
      location: form.location.trim() || "India",
      activeScholarships: Math.max(0, Number(form.activeScholarships) || 0),
      totalFunding: form.totalFunding.trim() || "₹5.0 Lakh",
      totalFundingValue: fundingValue,
      trustScore: Math.min(100, Math.max(0, Number(form.trustScore) || 85)),
      status: form.status,
      description:
        form.description.trim() ||
        "Verified scholarship partner collaborating on ScholarPath AI.",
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
            htmlFor="prv-name"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Organization Name *
          </label>
          <input
            id="prv-name"
            type="text"
            autoFocus
            required
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="e.g. Horizon Education Foundation"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none transition focus:border-[#d6ad39] focus:ring-4 focus:ring-[#ffca43]/15"
          />
        </div>

        <div>
          <label
            htmlFor="prv-type"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Provider Type
          </label>
          <select
            id="prv-type"
            value={form.type}
            onChange={(e) => updateField("type", e.target.value)}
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
            htmlFor="prv-status"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Verification Status
          </label>
          <select
            id="prv-status"
            value={form.status}
            onChange={(e) => updateField("status", e.target.value)}
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm font-medium text-[#152728] outline-none focus:border-[#d6ad39]"
          >
            <option value="Verified">Verified</option>
            <option value="Pending Review">Pending Review</option>
            <option value="Suspended">Suspended</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="prv-contact"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Nodal Contact Person *
          </label>
          <input
            id="prv-contact"
            type="text"
            required
            value={form.contactPerson}
            onChange={(e) => updateField("contactPerson", e.target.value)}
            placeholder="e.g. Ananya Deshmukh"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
          />
        </div>

        <div>
          <label
            htmlFor="prv-email"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Official Email *
          </label>
          <input
            id="prv-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="grants@organization.org"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
          />
        </div>

        <div>
          <label
            htmlFor="prv-location"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Headquarters / City
          </label>
          <input
            id="prv-location"
            type="text"
            value={form.location}
            onChange={(e) => updateField("location", e.target.value)}
            placeholder="e.g. Bengaluru, KA"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
          />
        </div>

        <div>
          <label
            htmlFor="prv-website"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Official Website
          </label>
          <input
            id="prv-website"
            type="url"
            value={form.website}
            onChange={(e) => updateField("website", e.target.value)}
            placeholder="https://organization.org"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
          />
        </div>

        <div>
          <label
            htmlFor="prv-funding"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Total Pledged Funding
          </label>
          <input
            id="prv-funding"
            type="text"
            value={form.totalFunding}
            onChange={(e) => updateField("totalFunding", e.target.value)}
            placeholder="e.g. ₹15.0 Lakh"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
          />
        </div>

        <div>
          <label
            htmlFor="prv-programs"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Active Scholarships
          </label>
          <input
            id="prv-programs"
            type="number"
            min="0"
            value={form.activeScholarships}
            onChange={(e) => updateField("activeScholarships", e.target.value)}
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="prv-description"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Organization Summary
          </label>
          <textarea
            id="prv-description"
            rows={3}
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
            placeholder="Focus areas, compliance notes, and scholarship mission..."
            className="w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] p-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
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
          className="rounded-full border border-[#e6eae7] px-5 py-2.5 text-xs font-semibold text-[#697a79] transition hover:bg-[#f7f8f6] hover:text-[#152728]"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-[#ffca43] px-6 py-2.5 text-xs font-bold text-[#152728] transition hover:bg-[#f5b91e]"
        >
          {isEditing ? <Save size={15} /> : <Plus size={15} />}
          {isEditing ? "Save Provider" : "Onboard Provider"}
        </button>
      </div>
    </form>
  );
}

export function ProviderFormModal({ isOpen, initialData, onClose, onSave }) {
  const dialogRef = useModalDialog(isOpen, onClose);
  const isEditing = Boolean(initialData);

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: "any" }}
      aria-labelledby="provider-form-title"
      className={`w-[calc(100%-2rem)] max-w-2xl ${DIALOG_SURFACE_CLASS}`}
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-[#152728] via-[#102227] to-[#0f2028] px-6 py-6 text-white sm:px-8">
        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#ffca43]/15 blur-2xl" />
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ffca43]/30 bg-[#ffca43]/10 px-3 py-1 text-[11px] font-semibold text-[#ffca43]">
              <Sparkles size={12} />
              {isEditing ? "EDIT PARTNER" : "NEW PROVIDER"}
            </span>
            <h1
              id="provider-form-title"
              className="mt-3 font-heading text-2xl font-bold"
            >
              {isEditing ? "Update Provider Profile" : "Add Scholarship Provider"}
            </h1>
            <p className="mt-1 text-xs text-white/65">
              Manage official contact details, trust verification, and funding
              pledges.
            </p>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close provider form"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 transition hover:bg-white/15 hover:text-[#ffca43]"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {isOpen && (
        <ProviderFormBody
          key={initialData?.id ?? "new"}
          initialData={initialData}
          onCancel={() => dialogRef.current?.close()}
          onSave={onSave}
        />
      )}
    </dialog>
  );
}

export function ProviderDetailsModal({ provider, onClose, onEdit }) {
  const dialogRef = useModalDialog(Boolean(provider), onClose);

  if (!provider) {
    return (
      <dialog
        ref={dialogRef}
        {...{ closedby: "any" }}
        aria-labelledby="provider-detail-title"
        className={DIALOG_SURFACE_CLASS}
      >
        <h1
          id="provider-detail-title"
          className="absolute h-px w-px overflow-hidden whitespace-nowrap [clip-path:inset(50%)]"
        >
          Provider Details
        </h1>
      </dialog>
    );
  }

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: "any" }}
      aria-labelledby="provider-detail-title"
      className={`w-[calc(100%-2rem)] max-w-xl ${DIALOG_SURFACE_CLASS}`}
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-[#152728] via-[#102227] to-[#0f2028] px-6 py-6 text-white sm:px-7">
        <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#ffca43]/15 blur-2xl" />

        <div className="relative flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#ffca43]/15 text-[#ffca43]">
              <OrgTypeIcon type={provider.type} size={23} />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold tracking-wider text-white/60">
                  {provider.id}
                </span>
                {provider.status === "Verified" && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                    <BadgeCheck size={12} />
                    Verified Partner
                  </span>
                )}
              </div>

              <h1
                id="provider-detail-title"
                className="mt-1.5 font-heading text-xl font-bold leading-snug sm:text-2xl"
              >
                {provider.name}
              </h1>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-white/70">
                <MapPin size={12} />
                {provider.location}
              </p>
            </div>
          </div>

          <button
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
            aria-label="Close provider details"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 transition hover:bg-white/15 hover:text-[#ffca43]"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <div className="space-y-5 p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold ${
              categoryBadgeStyles[provider.type] || ""
            }`}
          >
            {provider.type}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f7f8f6] px-3 py-1 text-xs font-semibold text-[#152728]">
            <ShieldCheck size={13} className="text-emerald-600" />
            Trust Score: {provider.trustScore}%
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 rounded-2xl bg-[#f7f8f6] p-4">
          <div>
            <p className="text-[11px] text-[#8b9997]">Funding Pledged</p>
            <p className="mt-1 font-heading text-base font-bold text-[#152728]">
              {provider.totalFunding}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#8b9997]">Scholarships</p>
            <p className="mt-1 font-heading text-base font-bold text-[#152728]">
              {provider.activeScholarships} active
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#8b9997]">Joined</p>
            <p className="mt-1 text-xs font-bold text-[#152728]">
              {provider.joinedAt}
            </p>
          </div>
        </div>

        <p className="text-sm leading-6 text-[#435451]">{provider.description}</p>

        <div className="space-y-2 rounded-xl border border-[#e6eae7] bg-[#fbfcfa] p-4 text-xs text-[#435451]">
          <p className="flex items-center gap-2">
            <UserRound size={14} className="text-[#8b9997]" />
            Nodal Officer:{" "}
            <strong className="text-[#152728]">{provider.contactPerson}</strong>
          </p>
          <p className="flex items-center gap-2">
            <Mail size={14} className="text-[#8b9997]" />
            {provider.email}
          </p>
          <p className="flex items-center gap-2">
            <Building2 size={14} className="text-[#8b9997]" />
            <a
              href={provider.website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#9a761d] hover:underline"
            >
              {provider.website}
              <ExternalLink size={12} />
            </a>
          </p>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-[#edf0ed] pt-4">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="rounded-full border border-[#e6eae7] px-4 py-2 text-xs font-semibold text-[#697a79] transition hover:bg-[#f7f8f6] hover:text-[#152728]"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              dialogRef.current?.close();
              onEdit(provider);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#152728] px-5 py-2 text-xs font-bold text-[#ffca43] transition hover:bg-[#203c3d]"
          >
            <Pencil size={13} />
            Edit Provider
          </button>
        </div>
      </div>
    </dialog>
  );
}

export function ProviderDeleteModal({ provider, onClose, onConfirm }) {
  const dialogRef = useModalDialog(Boolean(provider), onClose);

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: "any" }}
      aria-labelledby="delete-provider-title"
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
          className="rounded-full p-2 text-[#8b9997] transition hover:bg-[#f7f8f6] hover:text-[#152728]"
        >
          <X size={17} />
        </button>
      </div>

      <h1
        id="delete-provider-title"
        className="mt-4 font-heading text-lg font-bold text-[#152728]"
      >
        Remove Provider?
      </h1>
      <p className="mt-2 text-xs leading-5 text-[#697a79]">
        Are you sure you want to remove{" "}
        <strong className="text-[#152728]">
          {provider?.name || "this provider"}
        </strong>{" "}
        ({provider?.id}) from the partner directory?
      </p>

      <div className="mt-6 flex items-center justify-end gap-2.5">
        <button
          type="button"
          autoFocus
          onClick={() => dialogRef.current?.close()}
          className="rounded-full border border-[#e6eae7] px-5 py-2.5 text-xs font-semibold text-[#152728] transition hover:bg-[#f7f8f6]"
        >
          Keep Provider
        </button>
        <button
          type="button"
          onClick={() => provider && onConfirm(provider.id)}
          className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-rose-700"
        >
          <Trash2 size={14} />
          Remove Provider
        </button>
      </div>
    </dialog>
  );
}

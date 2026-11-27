"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  FlaskConical,
  GraduationCap,
  Pencil,
  Plus,
  Save,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { useModalDialog } from "../shared/useModalDialog";
import {
  categoryBadgeStyles,
  DIALOG_SURFACE_CLASS,
} from "../shared/adminHelpers";
import {
  requiredDocOptions,
  studentCategoryOptions,
} from "./eligibilityRulesData";

function buildRuleForm(initialData) {
  if (!initialData) {
    return {
      ruleName: "",
      scholarshipName: "",
      category: "Government",
      educationLevel: "Undergraduate",
      minPercentage: "70",
      maxIncome: "₹4.5 Lakh",
      maxIncomeValue: "450000",
      eligibleCategories: ["General", "OBC", "SC", "ST", "EWS"],
      statesText: "All India",
      requiredDocs: ["Academic Marksheet", "Income Certificate"],
      strictness: "Strict",
      status: "Active",
    };
  }

  return {
    ruleName: initialData.ruleName || "",
    scholarshipName: initialData.scholarshipName || "",
    category: initialData.category || "Government",
    educationLevel: initialData.educationLevel || "Undergraduate",
    minPercentage: String(initialData.minPercentage ?? 70),
    maxIncome: initialData.maxIncome || "₹4.5 Lakh",
    maxIncomeValue: String(initialData.maxIncomeValue ?? 450000),
    eligibleCategories: initialData.eligibleCategories || ["General"],
    statesText: (initialData.states || ["All India"]).join(", "),
    requiredDocs: initialData.requiredDocs || ["Academic Marksheet"],
    strictness: initialData.strictness || "Strict",
    status: initialData.status || "Active",
  };
}

function RuleFormBody({ initialData, onCancel, onSave }) {
  const [form, setForm] = useState(() => buildRuleForm(initialData));
  const [error, setError] = useState("");
  const isEditing = Boolean(initialData);

  const toggleChip = (key, value) => {
    setForm((prev) => {
      const current = prev[key];
      const next = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value];
      return { ...prev, [key]: next };
    });
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.ruleName.trim() || !form.scholarshipName.trim()) {
      setError("Please enter both a rule name and target scholarship.");
      return;
    }
    if (form.eligibleCategories.length === 0) {
      setError("Select at least one eligible student category.");
      return;
    }

    const states = form.statesText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    onSave({
      ...(initialData || {}),
      ruleName: form.ruleName.trim(),
      scholarshipName: form.scholarshipName.trim(),
      category: form.category,
      educationLevel: form.educationLevel,
      minPercentage: Math.min(100, Math.max(0, Number(form.minPercentage) || 0)),
      maxIncome: form.maxIncome.trim() || "No Cap",
      maxIncomeValue: Number(form.maxIncomeValue) || 99999999,
      eligibleCategories: form.eligibleCategories,
      states: states.length > 0 ? states : ["All India"],
      requiredDocs:
        form.requiredDocs.length > 0
          ? form.requiredDocs
          : ["Academic Marksheet"],
      strictness: form.strictness,
      status: form.status,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-h-[72vh] space-y-4 overflow-y-auto px-6 py-6 sm:px-8"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="rule-name"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Rule Name *
          </label>
          <input
            id="rule-name"
            type="text"
            autoFocus
            required
            value={form.ruleName}
            onChange={(e) => setForm({ ...form, ruleName: e.target.value })}
            placeholder="e.g. Merit-Cum-Means Gate"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
          />
        </div>

        <div>
          <label
            htmlFor="rule-scholarship"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Linked Scholarship *
          </label>
          <input
            id="rule-scholarship"
            type="text"
            required
            value={form.scholarshipName}
            onChange={(e) =>
              setForm({ ...form, scholarshipName: e.target.value })
            }
            placeholder="e.g. National Merit Scholarship"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
          />
        </div>

        <div>
          <label
            htmlFor="rule-category"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Provider Type
          </label>
          <select
            id="rule-category"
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
            htmlFor="rule-level"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Education Level
          </label>
          <select
            id="rule-level"
            value={form.educationLevel}
            onChange={(e) =>
              setForm({ ...form, educationLevel: e.target.value })
            }
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm font-medium text-[#152728] outline-none focus:border-[#d6ad39]"
          >
            <option value="Undergraduate">Undergraduate</option>
            <option value="Postgraduate">Postgraduate</option>
            <option value="Doctoral">Doctoral</option>
            <option value="Diploma / ITI">Diploma / ITI</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="rule-min-pct"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Minimum Percentage (%)
          </label>
          <input
            id="rule-min-pct"
            type="number"
            min="0"
            max="100"
            value={form.minPercentage}
            onChange={(e) =>
              setForm({ ...form, minPercentage: e.target.value })
            }
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
          />
        </div>

        <div>
          <label
            htmlFor="rule-income-label"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Annual Income Ceiling
          </label>
          <input
            id="rule-income-label"
            type="text"
            value={form.maxIncome}
            onChange={(e) => setForm({ ...form, maxIncome: e.target.value })}
            placeholder="e.g. ₹4.5 Lakh or No Cap"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
          />
        </div>

        <div>
          <label
            htmlFor="rule-income-num"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Income Cap (₹ numeric for matching)
          </label>
          <input
            id="rule-income-num"
            type="number"
            min="0"
            value={form.maxIncomeValue}
            onChange={(e) =>
              setForm({ ...form, maxIncomeValue: e.target.value })
            }
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="rule-strictness"
              className="mb-1.5 block text-xs font-semibold text-[#152728]"
            >
              Mode
            </label>
            <select
              id="rule-strictness"
              value={form.strictness}
              onChange={(e) =>
                setForm({ ...form, strictness: e.target.value })
              }
              className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3 text-sm font-medium text-[#152728] outline-none focus:border-[#d6ad39]"
            >
              <option value="Strict">Strict</option>
              <option value="Flexible">Flexible</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="rule-status"
              className="mb-1.5 block text-xs font-semibold text-[#152728]"
            >
              Status
            </label>
            <select
              id="rule-status"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3 text-sm font-medium text-[#152728] outline-none focus:border-[#d6ad39]"
            >
              <option value="Active">Active</option>
              <option value="Testing">Testing</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="rule-states"
            className="mb-1.5 block text-xs font-semibold text-[#152728]"
          >
            Eligible States (comma separated)
          </label>
          <input
            id="rule-states"
            type="text"
            value={form.statesText}
            onChange={(e) => setForm({ ...form, statesText: e.target.value })}
            placeholder="All India or Madhya Pradesh, Maharashtra"
            className="h-11 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] px-3.5 text-sm text-[#152728] outline-none focus:border-[#d6ad39]"
          />
        </div>
      </div>

      {/* Student Categories */}
      <div className="rounded-xl bg-[#f7f8f6] p-4">
        <p className="mb-2.5 text-xs font-semibold text-[#152728]">
          Eligible Student Categories
        </p>
        <div className="flex flex-wrap gap-2">
          {studentCategoryOptions.map((cat) => {
            const active = form.eligibleCategories.includes(cat);
            return (
              <button
                key={cat}
                type="button"
                onClick={() => toggleChip("eligibleCategories", cat)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-[#152728] bg-[#152728] text-[#ffca43]"
                    : "border-[#e6eae7] bg-white text-[#697a79] hover:border-[#ffca43]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Required Documents */}
      <div className="rounded-xl bg-[#f7f8f6] p-4">
        <p className="mb-2.5 text-xs font-semibold text-[#152728]">
          Required Verification Documents
        </p>
        <div className="flex flex-wrap gap-2">
          {requiredDocOptions.map((doc) => {
            const active = form.requiredDocs.includes(doc);
            return (
              <button
                key={doc}
                type="button"
                onClick={() => toggleChip("requiredDocs", doc)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-[#d5a928] bg-[#fff5d9] text-[#9a6b00]"
                    : "border-[#e6eae7] bg-white text-[#697a79] hover:border-[#ffca43]"
                }`}
              >
                {doc}
              </button>
            );
          })}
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
          {isEditing ? "Save Rule" : "Activate Rule"}
        </button>
      </div>
    </form>
  );
}

export function RuleFormModal({ isOpen, initialData, onClose, onSave }) {
  const dialogRef = useModalDialog(isOpen, onClose);
  const isEditing = Boolean(initialData);

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: "any" }}
      aria-labelledby="rule-form-title"
      className={`w-[calc(100%-2rem)] max-w-2xl ${DIALOG_SURFACE_CLASS}`}
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-[#152728] via-[#102227] to-[#0f2028] px-6 py-6 text-white sm:px-8">
        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#ffca43]/15 blur-2xl" />
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ffca43]/30 bg-[#ffca43]/10 px-3 py-1 text-[11px] font-semibold text-[#ffca43]">
              <Sparkles size={12} />
              {isEditing ? "EDIT CRITERIA" : "NEW ELIGIBILITY RULE"}
            </span>
            <h1
              id="rule-form-title"
              className="mt-3 font-heading text-2xl font-bold"
            >
              {isEditing ? "Update Matching Rule" : "Create Eligibility Rule"}
            </h1>
            <p className="mt-1 text-xs text-white/65">
              Define academic thresholds, income caps, category gates, and
              required documents.
            </p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close rule form"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 transition hover:bg-white/15 hover:text-[#ffca43]"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {isOpen && (
        <RuleFormBody
          key={initialData?.id ?? "new"}
          initialData={initialData}
          onCancel={() => dialogRef.current?.close()}
          onSave={onSave}
        />
      )}
    </dialog>
  );
}

export function RuleDetailsModal({ rule, onClose, onEdit }) {
  const dialogRef = useModalDialog(Boolean(rule), onClose);

  if (!rule) {
    return (
      <dialog
        ref={dialogRef}
        {...{ closedby: "any" }}
        aria-labelledby="rule-detail-title"
        className={DIALOG_SURFACE_CLASS}
      >
        <h1
          id="rule-detail-title"
          className="absolute h-px w-px overflow-hidden whitespace-nowrap [clip-path:inset(50%)]"
        >
          Eligibility Rule Details
        </h1>
      </dialog>
    );
  }

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: "any" }}
      aria-labelledby="rule-detail-title"
      className={`w-[calc(100%-2rem)] max-w-xl ${DIALOG_SURFACE_CLASS}`}
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-[#152728] via-[#102227] to-[#0f2028] px-6 py-6 text-white sm:px-7">
        <div className="relative flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#ffca43]/15 text-[#ffca43]">
              <ClipboardCheck size={23} />
            </div>
            <div>
              <span className="text-[11px] font-semibold tracking-wider text-white/60">
                {rule.id}
              </span>
              <h1
                id="rule-detail-title"
                className="mt-1 font-heading text-xl font-bold sm:text-2xl"
              >
                {rule.ruleName}
              </h1>
              <p className="mt-1 text-xs text-white/70">
                Linked to {rule.scholarshipName}
              </p>
            </div>
          </div>

          <button
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
            aria-label="Close rule details"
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
              categoryBadgeStyles[rule.category] || ""
            }`}
          >
            {rule.category}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#e6eae7] bg-[#f7f8f6] px-3 py-1 text-xs font-semibold text-[#152728]">
            <GraduationCap size={13} />
            {rule.educationLevel}
          </span>
          <span className="rounded-full bg-[#fff5d9] px-3 py-1 text-xs font-semibold text-[#9a6b00]">
            {rule.strictness} Matching
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 rounded-2xl bg-[#f7f8f6] p-4">
          <div>
            <p className="text-[11px] text-[#8b9997]">Min Marks</p>
            <p className="mt-1 font-heading text-lg font-bold text-[#152728]">
              {rule.minPercentage}%
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#8b9997]">Income Cap</p>
            <p className="mt-1 font-heading text-base font-bold text-[#152728]">
              {rule.maxIncome}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#8b9997]">Matched Pool</p>
            <p className="mt-1 font-heading text-lg font-bold text-[#152728]">
              {rule.matchedStudents.toLocaleString("en-IN")}
            </p>
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#8b9997]">
            Eligible Categories & States
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {rule.eligibleCategories.map((cat) => (
              <span
                key={cat}
                className="rounded-md bg-[#152728] px-2.5 py-1 text-[11px] font-semibold text-[#ffca43]"
              >
                {cat}
              </span>
            ))}
            {rule.states.map((st) => (
              <span
                key={st}
                className="rounded-md border border-[#e6eae7] bg-white px-2.5 py-1 text-[11px] font-medium text-[#697a79]"
              >
                {st}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#e6eae7] bg-[#fbfcfa] p-4">
          <p className="flex items-center gap-1.5 text-xs font-bold text-[#152728]">
            <FileCheck2 size={15} className="text-[#a47a13]" />
            Required Documents
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {rule.requiredDocs.map((doc) => (
              <span
                key={doc}
                className="rounded-lg border border-[#e6eae7] bg-white px-2.5 py-1 text-[11px] font-medium text-[#435451]"
              >
                {doc}
              </span>
            ))}
          </div>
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
              onEdit(rule);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#152728] px-5 py-2 text-xs font-bold text-[#ffca43] transition hover:bg-[#203c3d]"
          >
            <Pencil size={13} />
            Edit Rule
          </button>
        </div>
      </div>
    </dialog>
  );
}

export function RuleSimulatorModal({ isOpen, rules, onClose }) {
  const dialogRef = useModalDialog(isOpen, onClose);
  const [profile, setProfile] = useState({
    educationLevel: "Undergraduate",
    percentage: 82,
    category: "OBC",
    incomeValue: 240000,
    state: "Madhya Pradesh",
  });

  const matchedRules = useMemo(() => {
    return rules.filter((rule) => {
      if (rule.status !== "Active") return false;
      const levelOk = rule.educationLevel === profile.educationLevel;
      const pctOk = Number(profile.percentage) >= rule.minPercentage;
      const catOk = rule.eligibleCategories.includes(profile.category);
      const incOk = Number(profile.incomeValue) <= rule.maxIncomeValue;
      const stateOk =
        rule.states.includes("All India") ||
        rule.states.includes(profile.state);

      return levelOk && pctOk && catOk && incOk && stateOk;
    });
  }, [rules, profile]);

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: "any" }}
      aria-labelledby="rule-simulator-title"
      className={`w-[calc(100%-2rem)] max-w-2xl ${DIALOG_SURFACE_CLASS}`}
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-[#152728] via-[#102227] to-[#0f2028] px-6 py-6 text-white sm:px-8">
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ffca43]/30 bg-[#ffca43]/10 px-3 py-1 text-[11px] font-semibold text-[#ffca43]">
              <FlaskConical size={12} />
              AI ENGINE SIMULATOR
            </span>
            <h1
              id="rule-simulator-title"
              className="mt-3 font-heading text-2xl font-bold"
            >
              Test Eligibility Matching
            </h1>
            <p className="mt-1 text-xs text-white/65">
              Simulate a student profile from ScholarPath AI to preview which
              active rules qualify.
            </p>
          </div>
          <button
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
            aria-label="Close rule simulator"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 transition hover:bg-white/15 hover:text-[#ffca43]"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <div className="max-h-[72vh] space-y-5 overflow-y-auto p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-3.5 rounded-2xl bg-[#f7f8f6] p-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="sim-level"
              className="mb-1 block text-[11px] font-semibold text-[#697a79]"
            >
              Education Level
            </label>
            <select
              id="sim-level"
              value={profile.educationLevel}
              onChange={(e) =>
                setProfile({ ...profile, educationLevel: e.target.value })
              }
              className="h-10 w-full rounded-xl border border-[#e6eae7] bg-white px-3 text-xs font-semibold text-[#152728]"
            >
              <option value="Undergraduate">Undergraduate</option>
              <option value="Postgraduate">Postgraduate</option>
              <option value="Doctoral">Doctoral</option>
              <option value="Diploma / ITI">Diploma / ITI</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="sim-pct"
              className="mb-1 block text-[11px] font-semibold text-[#697a79]"
            >
              Academic Score (%)
            </label>
            <input
              id="sim-pct"
              type="number"
              min="0"
              max="100"
              value={profile.percentage}
              onChange={(e) =>
                setProfile({ ...profile, percentage: e.target.value })
              }
              className="h-10 w-full rounded-xl border border-[#e6eae7] bg-white px-3 text-xs font-semibold text-[#152728]"
            />
          </div>

          <div>
            <label
              htmlFor="sim-cat"
              className="mb-1 block text-[11px] font-semibold text-[#697a79]"
            >
              Category
            </label>
            <select
              id="sim-cat"
              value={profile.category}
              onChange={(e) =>
                setProfile({ ...profile, category: e.target.value })
              }
              className="h-10 w-full rounded-xl border border-[#e6eae7] bg-white px-3 text-xs font-semibold text-[#152728]"
            >
              {studentCategoryOptions.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="sim-income"
              className="mb-1 block text-[11px] font-semibold text-[#697a79]"
            >
              Family Income (₹)
            </label>
            <select
              id="sim-income"
              value={profile.incomeValue}
              onChange={(e) =>
                setProfile({ ...profile, incomeValue: Number(e.target.value) })
              }
              className="h-10 w-full rounded-xl border border-[#e6eae7] bg-white px-3 text-xs font-semibold text-[#152728]"
            >
              <option value={90000}>Below ₹1 Lakh</option>
              <option value={240000}>₹1–2.5 Lakh</option>
              <option value={420000}>₹2.5–5 Lakh</option>
              <option value={750000}>₹5–8 Lakh</option>
              <option value={950000}>Above ₹8 Lakh</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="sim-state"
              className="mb-1 block text-[11px] font-semibold text-[#697a79]"
            >
              Domicile State
            </label>
            <select
              id="sim-state"
              value={profile.state}
              onChange={(e) =>
                setProfile({ ...profile, state: e.target.value })
              }
              className="h-10 w-full rounded-xl border border-[#e6eae7] bg-white px-3 text-xs font-semibold text-[#152728]"
            >
              <option value="Madhya Pradesh">Madhya Pradesh</option>
              <option value="Maharashtra">Maharashtra</option>
              <option value="Rajasthan">Rajasthan</option>
              <option value="Uttar Pradesh">Uttar Pradesh</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-heading text-sm font-bold text-[#152728]">
              Matched Active Rules ({matchedRules.length})
            </h2>
            <span className="text-[11px] text-[#8b9997]">
              Evaluated against {rules.filter((r) => r.status === "Active").length} active rules
            </span>
          </div>

          {matchedRules.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#d9e0da] p-6 text-center text-xs text-[#697a79]">
              No active rules matched this sample profile. Try adjusting marks
              or income ceiling.
            </div>
          ) : (
            <div className="space-y-2.5">
              {matchedRules.map((rule) => (
                <div
                  key={rule.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#e6eae7] bg-white p-3.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#152728]">
                      {rule.scholarshipName}
                    </p>
                    <p className="mt-0.5 text-xs text-[#697a79]">
                      {rule.ruleName} • Min {rule.minPercentage}% • Cap{" "}
                      {rule.maxIncome}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                    <CheckCircle2 size={12} />
                    Eligible
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}

export function RuleDeleteModal({ rule, onClose, onConfirm }) {
  const dialogRef = useModalDialog(Boolean(rule), onClose);

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: "any" }}
      aria-labelledby="delete-rule-title"
      className={`w-[calc(100%-2rem)] max-w-md p-6 ${DIALOG_SURFACE_CLASS}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
          <AlertTriangle size={22} />
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close delete rule dialog"
          className="rounded-full p-2 text-[#8b9997] transition hover:bg-[#f7f8f6]"
        >
          <X size={17} />
        </button>
      </div>

      <h1
        id="delete-rule-title"
        className="mt-4 font-heading text-lg font-bold text-[#152728]"
      >
        Delete Eligibility Rule?
      </h1>
      <p className="mt-2 text-xs leading-5 text-[#697a79]">
        Remove <strong className="text-[#152728]">{rule?.ruleName}</strong> (
        {rule?.id})? Students will no longer be evaluated against this criteria.
      </p>

      <div className="mt-6 flex items-center justify-end gap-2.5">
        <button
          type="button"
          autoFocus
          onClick={() => dialogRef.current?.close()}
          className="rounded-full border border-[#e6eae7] px-5 py-2.5 text-xs font-semibold text-[#152728] transition hover:bg-[#f7f8f6]"
        >
          Keep Rule
        </button>
        <button
          type="button"
          onClick={() => rule && onConfirm(rule.id)}
          className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-rose-700"
        >
          <Trash2 size={14} />
          Delete Rule
        </button>
      </div>
    </dialog>
  );
}

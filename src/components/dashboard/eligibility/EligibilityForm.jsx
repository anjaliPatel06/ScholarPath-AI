
"use client";

import {
  GraduationCap,
  UserRound,
  Wallet,
  ArrowRight,
  RotateCcw,
} from "lucide-react";

const inputClass =
  "mt-2 w-full rounded-xl border border-[#e6eae7] bg-[#fafbf9] px-4 py-3 text-sm text-[#152728] outline-none transition placeholder:text-[#a0aaa6] focus:border-[#d6ad39] focus:ring-2 focus:ring-[#ffca43]/15";

const labelClass = "text-xs font-semibold text-[#435653]";

function FormSection({ icon: Icon, title, description, children }) {
  return (
    <section className="rounded-2xl border border-[#e6eae7] bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-[#fff5d9] p-3 text-[#a47a13]">
          <Icon size={20} />
        </div>
        <div>
          <h3 className="font-heading text-base font-bold text-[#152728]">
            {title}
          </h3>
          <p className="mt-1 text-xs text-[#697a79]">{description}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {children}
      </div>
    </section>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      {children}
    </div>
  );
}

export default function EligibilityForm({ onSubmit }) {
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    onSubmit(Object.fromEntries(formData.entries()));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <FormSection
        icon={GraduationCap}
        title="Academic Information"
        description="Tell us about your current education."
      >
        <Field label="Education Level">
          <select name="education" required className={inputClass} defaultValue="">
            <option value="" disabled>Select education level</option>
            <option value="Undergraduate">Undergraduate</option>
            <option value="Postgraduate">Postgraduate</option>
            <option value="Diploma">Diploma</option>
            <option value="PhD">PhD</option>
          </select>
        </Field>

        <Field label="Course / Stream">
          <input
            name="course"
            required
            placeholder="e.g. B.Tech, B.Sc, B.Com"
            className={inputClass}
          />
        </Field>

        <Field label="Current Year">
          <select name="year" required defaultValue="" className={inputClass}>
            <option value="" disabled>Select year</option>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="4th Year">4th Year</option>
          </select>
        </Field>

        <Field label="Previous Academic Percentage">
          <input
            name="percentage"
            type="number"
            min="0"
            max="100"
            step="0.01"
            required
            placeholder="e.g. 82"
            className={inputClass}
          />
        </Field>
      </FormSection>

      <FormSection
        icon={UserRound}
        title="Personal Information"
        description="Basic details used for scholarship matching."
      >
        <Field label="State">
          <select name="state" required defaultValue="" className={inputClass}>
            <option value="" disabled>Select your state</option>
            <option value="Madhya Pradesh">Madhya Pradesh</option>
            <option value="Maharashtra">Maharashtra</option>
            <option value="Rajasthan">Rajasthan</option>
            <option value="Uttar Pradesh">Uttar Pradesh</option>
            <option value="Other">Other</option>
          </select>
        </Field>

        <Field label="Category">
          <select name="category" required defaultValue="" className={inputClass}>
            <option value="" disabled>Select category</option>
            <option value="General">General</option>
            <option value="OBC">OBC</option>
            <option value="SC">SC</option>
            <option value="ST">ST</option>
            <option value="EWS">EWS</option>
          </select>
        </Field>
      </FormSection>

      <FormSection
        icon={Wallet}
        title="Financial Information"
        description="Help us identify need-based opportunities."
      >
        <Field label="Annual Family Income">
          <select
            name="income"
            required
            defaultValue=""
            className={inputClass}
          >
            <option value="" disabled>Select annual income</option>
            <option value="Below ₹1 lakh">Below ₹1 lakh</option>
            <option value="₹1–2.5 lakh">₹1–2.5 lakh</option>
            <option value="₹2.5–5 lakh">₹2.5–5 lakh</option>
            <option value="₹5–8 lakh">₹5–8 lakh</option>
            <option value="Above ₹8 lakh">Above ₹8 lakh</option>
          </select>
        </Field>

        <Field label="Family Occupation">
          <select
            name="occupation"
            required
            defaultValue=""
            className={inputClass}
          >
            <option value="" disabled>Select occupation</option>
            <option value="Salaried">Salaried</option>
            <option value="Self Employed">Self Employed</option>
            <option value="Agriculture">Agriculture</option>
            <option value="Business">Business</option>
            <option value="Other">Other</option>
          </select>
        </Field>
      </FormSection>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="reset"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#e6eae7] px-5 py-3 text-sm font-semibold text-[#697a79] transition hover:bg-[#f7f8f6]"
        >
          <RotateCcw size={16} />
          Reset Form
        </button>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#152728] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#203c3d]"
        >
          Check Eligibility
          <ArrowRight size={17} />
        </button>
      </div>
    </form>
  );
}

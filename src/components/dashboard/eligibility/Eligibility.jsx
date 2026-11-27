
"use client";

import { useState } from "react";
import { CheckCircle2, ClipboardCheck, Sparkles } from "lucide-react";

import EligibilityHeader from "./EligibilityHeader";
import EligibilityForm from "./EligibilityForm";
import EligibilityGuide from "./EligibilityGuide";

export default function Eligibility() {
  const [submitted, setSubmitted] = useState(false);
  const [studentDetails, setStudentDetails] = useState(null);

  const handleEligibilitySubmit = (data) => {
    setStudentDetails(data);
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-[1500px] space-y-6">
      <EligibilityHeader />

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1fr_320px]">
        <div className="space-y-5">
          {submitted && (
            <div className="rounded-2xl border border-[#cde8d5] bg-[#eff9f1] p-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 text-[#278653]" size={21} />

                <div>
                  <h3 className="text-sm font-bold text-[#216b43]">
                    Your details have been submitted
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-[#52745e]">
                    Your profile information is ready for eligibility
                    assessment. Connect the eligibility API to receive
                    scholarship-specific results.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-lg bg-white px-3 py-2 text-xs text-[#435653]">
                  {studentDetails?.education}
                </span>
                <span className="rounded-lg bg-white px-3 py-2 text-xs text-[#435653]">
                  {studentDetails?.course}
                </span>
                <span className="rounded-lg bg-white px-3 py-2 text-xs text-[#435653]">
                  {studentDetails?.category}
                </span>
              </div>
            </div>
          )}

          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="rounded-lg bg-[#fff5d9] p-2 text-[#a47a13]">
                <ClipboardCheck size={19} />
              </div>

              <div>
                <h2 className="font-heading text-lg font-bold text-[#152728]">
                  Student Assessment
                </h2>
                <p className="text-xs text-[#697a79]">
                  Complete the details below to begin.
                </p>
              </div>
            </div>

            <EligibilityForm onSubmit={handleEligibilitySubmit} />
          </div>
        </div>

        <aside className="space-y-5 xl:sticky xl:top-6">
          <EligibilityGuide />
        </aside>
      </div>

      <div className="flex items-center justify-center gap-2 rounded-xl border border-[#e6eae7] bg-white px-4 py-3 text-center text-[11px] text-[#697a79]">
        <Sparkles size={14} className="shrink-0 text-[#c49a29]" />
        Your information should be accurate. Final eligibility depends on
        individual scholarship rules and verification.
      </div>
    </div>
  );
}

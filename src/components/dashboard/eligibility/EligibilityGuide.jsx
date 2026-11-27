
import {
  Lightbulb,
  FileCheck,
  IdCard,
  Wallet,
  GraduationCap,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const documents = [
  { label: "Academic Marksheet", icon: GraduationCap },
  { label: "Income Certificate", icon: Wallet },
  { label: "Category Certificate", icon: IdCard },
  { label: "Identity Proof", icon: FileCheck },
];

export default function EligibilityGuide() {
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#eadcae] bg-[#fffaf0] p-5">
        <div className="flex items-center gap-2 text-[#a47a13]">
          <Lightbulb size={19} />
          <h3 className="text-sm font-bold">Smart Tip</h3>
        </div>

        <p className="mt-3 text-xs leading-6 text-[#786a48]">
          Enter accurate academic and financial details to get more relevant
          scholarship matches. Incorrect information may affect your eligibility.
        </p>
      </div>

      <div className="rounded-2xl border border-[#e6eae7] bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2">
          <FileCheck size={19} className="text-[#a47a13]" />
          <h3 className="font-heading text-sm font-bold text-[#152728]">
            Keep Documents Ready
          </h3>
        </div>

        <p className="mt-1 text-xs text-[#697a79]">
          These documents may be required for applications.
        </p>

        <div className="mt-5 space-y-4">
          {documents.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} className="flex items-center gap-3">
                <div className="rounded-lg bg-[#f3f5f2] p-2 text-[#697a79]">
                  <Icon size={17} />
                </div>
                <span className="text-xs font-medium text-[#435653]">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-5 rounded-xl bg-[#f7f8f6] p-3">
          <div className="flex items-center gap-2 text-[#278653]">
            <ShieldCheck size={16} />
            <span className="text-xs font-semibold">Document readiness</span>
          </div>
          <p className="mt-1 text-[11px] leading-5 text-[#697a79]">
            Requirements vary by scholarship. Check each scholarship's official
            guidelines before applying.
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-[#152728] p-5 text-white">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ffca43] text-[#152728]">
          <GraduationCap size={21} />
        </div>

        <h3 className="mt-4 font-heading text-base font-bold">
          Find the Right Opportunity
        </h3>

        <p className="mt-2 text-xs leading-5 text-white/60">
          Explore scholarships from government, private foundations, NGOs
          and CSR programmes.
        </p>

        <a
          href="/dashboard/scholarships"
          className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#ffca43] hover:underline"
        >
          Explore Scholarships <ArrowRight size={15} />
        </a>
      </div>
    </div>
  );
}


import {
  CheckCircle2,
  TrendingUp,
  AlertCircle,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const strengths = [
  "Strong academic performance",
  "Good financial need profile",
  "Consistent academic background",
];

const improvements = [
  "Add more achievements and certifications",
  "Complete all profile sections",
  "Upload supporting academic documents",
];

export default function ScoreInsights() {
  return (
    <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <div className="rounded-2xl border border-[#dcebe0] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#eaf5ed] p-2.5 text-[#278653]">
            <TrendingUp size={20} />
          </div>
          <div>
            <h3 className="font-heading text-base font-bold text-[#152728]">
              Your Strengths
            </h3>
            <p className="mt-1 text-xs text-[#697a79]">
              Areas where your profile stands out
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {strengths.map((item) => (
            <div key={item} className="flex items-start gap-3">
              <CheckCircle2
                size={17}
                className="mt-0.5 shrink-0 text-[#278653]"
              />
              <p className="text-sm leading-5 text-[#435653]">{item}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl bg-[#eff8f1] p-3">
          <p className="text-xs font-semibold text-[#278653]">
            Keep building on these strengths.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-[#eee3c8] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#fff5d9] p-2.5 text-[#a47a13]">
            <AlertCircle size={20} />
          </div>
          <div>
            <h3 className="font-heading text-base font-bold text-[#152728]">
              Improvement Areas
            </h3>
            <p className="mt-1 text-xs text-[#697a79]">
              Opportunities to strengthen your profile
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {improvements.map((item) => (
            <div key={item} className="flex items-start gap-3">
              <ArrowUpRight
                size={17}
                className="mt-0.5 shrink-0 text-[#b88713]"
              />
              <p className="text-sm leading-5 text-[#435653]">{item}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl bg-[#fffaf0] p-3">
          <p className="text-xs font-semibold text-[#9a761d]">
            Small improvements can make your profile stronger.
          </p>
        </div>
      </div>
    </section>
  );
}


import {
  GraduationCap,
  Wallet,
  UserRound,
  Award,
  ChartNoAxesCombined,
} from "lucide-react";

const factors = [
  {
    name: "Academic Performance",
    score: 92,
    weight: "35%",
    description: "Based on academic marks and performance",
    icon: GraduationCap,
  },
  {
    name: "Financial Need",
    score: 88,
    weight: "25%",
    description: "Based on family income information",
    icon: Wallet,
  },
  {
    name: "Profile Completeness",
    score: 80,
    weight: "20%",
    description: "Based on completed profile details",
    icon: UserRound,
  },
  {
    name: "Achievements & Activities",
    score: 78,
    weight: "20%",
    description: "Based on achievements and extracurriculars",
    icon: Award,
  },
];

export default function ScoreBreakdown() {
  return (
    <section className="rounded-2xl border border-[#e6eae7] bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="font-heading text-base font-bold text-[#152728]">
            Score Breakdown
          </h3>
          <p className="mt-1 text-xs text-[#697a79]">
            Understand how your profile is evaluated
          </p>
        </div>

        <div className="rounded-xl bg-[#fff5d9] p-2.5 text-[#a47a13]">
          <ChartNoAxesCombined size={20} />
        </div>
      </div>

      <div className="mt-6 space-y-6">
        {factors.map((factor) => {
          const Icon = factor.icon;

          return (
            <div key={factor.name}>
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#f3f5f2] p-2.5 text-[#536963]">
                  <Icon size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#152728]">
                      {factor.name}
                    </p>
                    <span className="text-sm font-bold text-[#152728]">
                      {factor.score}/100
                    </span>
                  </div>

                  <p className="mt-1 text-[11px] text-[#8a9995]">
                    {factor.description}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-3">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#edf0eb]">
                  <div
                    className="h-full rounded-full bg-[#d6ad39] transition-all duration-700"
                    style={{ width: `${factor.score}%` }}
                  />
                </div>
                <span className="w-10 text-right text-[11px] font-semibold text-[#697a79]">
                  {factor.weight}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 rounded-xl bg-[#f8f9f6] p-3">
        <p className="text-[11px] leading-5 text-[#697a79]">
          Factor weights and scores are illustrative. The final scoring
          methodology should be defined and validated by your backend model.
        </p>
      </div>
    </section>
  );
}

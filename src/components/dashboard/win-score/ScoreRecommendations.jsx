
import Link from "next/link";
import {
  Sparkles,
  FileCheck,
  Award,
  UserRound,
  ArrowRight,
  Target,
} from "lucide-react";

const recommendations = [
  {
    title: "Complete Your Profile",
    description:
      "Add missing personal and academic details to improve your profile completeness.",
    icon: UserRound,
    href: "/dashboard/profile",
    priority: "High Priority",
  },
  {
    title: "Upload Your Documents",
    description:
      "Keep your marksheets and certificates ready for scholarship applications.",
    icon: FileCheck,
    href: "/dashboard/documents",
    priority: "Recommended",
  },
  {
    title: "Add Your Achievements",
    description:
      "Include certifications, awards and extracurricular achievements.",
    icon: Award,
    href: "/dashboard/profile",
    priority: "Recommended",
  },
];

export default function ScoreRecommendations() {
  return (
    <section className="rounded-2xl border border-[#e6eae7] bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#fff5d9] p-2.5 text-[#a47a13]">
            <Sparkles size={20} />
          </div>
          <div>
            <h3 className="font-heading text-base font-bold text-[#152728]">
              Your Personalized Action Plan
            </h3>
            <p className="mt-1 text-xs text-[#697a79]">
              Recommended next steps to strengthen your profile
            </p>
          </div>
        </div>

        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#f3f5f2] px-3 py-1.5 text-[10px] font-semibold text-[#697a79]">
          <Target size={13} />
          3 Suggested Actions
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {recommendations.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex flex-col rounded-xl border border-[#e6eae7] p-4 transition hover:border-[#e6cf8c] hover:bg-[#fffdf8]"
            >
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-[#f3f5f2] p-2.5 text-[#536963]">
                  <Icon size={20} />
                </div>

                <span className="text-[10px] font-semibold text-[#a47a13]">
                  STEP 0{index + 1}
                </span>
              </div>

              <h4 className="mt-4 text-sm font-bold text-[#152728]">
                {item.title}
              </h4>

              <p className="mt-2 flex-1 text-xs leading-5 text-[#697a79]">
                {item.description}
              </p>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#e6eae7] pt-3">
                <span className="text-[10px] font-medium text-[#a47a13]">
                  {item.priority}
                </span>

                <Link
                  href={item.href}
                  aria-label={`Go to ${item.title}`}
                  className="rounded-lg p-2 text-[#152728] transition hover:bg-[#fff5d9]"
                >
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

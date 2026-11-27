
import { ArrowUpRight, GraduationCap, Sparkles } from "lucide-react";
import Link from "next/link";

const scholarships = [
  {
    name: "National Scholarship Scheme",
    provider: "Government of India",
    amount: "₹20,000",
    match: "92%",
    category: "Merit Based",
  },
  {
    name: "Post Matric Scholarship",
    provider: "State Government",
    amount: "As per rules",
    match: "86%",
    category: "Need Based",
  },
  {
    name: "Foundation Excellence Award",
    provider: "Private Foundation",
    amount: "₹30,000",
    match: "78%",
    category: "Academic Excellence",
  },
];

export default function RecommendedScholarships() {
  return (
    <div className="rounded-2xl border border-[#e6eae7] bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="font-heading text-base font-bold text-[#152728]">
            Recommended For You
          </h3>
          <p className="mt-1 text-xs text-[#697a79]">
            Opportunities matching your profile
          </p>
        </div>
        <Sparkles size={20} className="text-[#d6a51e]" />
      </div>

      <div className="mt-5 space-y-3">
        {scholarships.map((item) => (
          <div
            key={item.name}
            className="rounded-xl border border-[#e6eae7] p-4 transition hover:border-[#e7c66e] hover:bg-[#fffdf7]"
          >
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-[#f2f5f2] p-2.5 text-[#152728]">
                <GraduationCap size={21} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-[#152728]">
                    {item.name}
                  </h4>
                  <span className="rounded-full bg-[#eaf5ed] px-2.5 py-1 text-[10px] font-bold text-[#278653]">
                    {item.match} Match
                  </span>
                </div>

                <p className="mt-1 text-xs text-[#697a79]">
                  {item.provider}
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#152728]">
                    {item.amount}
                  </span>
                  <span className="text-[10px] text-[#697a79]">
                    {item.category}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Link
        href="/dashboard/scholarships"
        className="mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-[#152728] hover:text-[#b88713]"
      >
        Explore all scholarships <ArrowUpRight size={16} />
      </Link>
    </div>
  );
}

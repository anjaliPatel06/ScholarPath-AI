import {
  Users,
  GraduationCap,
  ClipboardList,
  Building2,
  ArrowUpRight,
} from "lucide-react";

const icons = {
  students: Users,
  scholarships: GraduationCap,
  pending: ClipboardList,
  providers: Building2,
};

export default function AdminStats({ stats }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = icons[stat.type];

        return (
          <div
            key={stat.title}
            className="group rounded-2xl border border-[#e6eae7] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#ffca43]/70 hover:shadow-lg hover:shadow-[#152728]/[0.05]"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#152728]/[0.07] text-[#152728] transition group-hover:bg-[#ffca43]/20">
                <Icon size={21} />
              </div>

              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                <ArrowUpRight size={12} />
                {stat.change}
              </span>
            </div>

            <p className="mt-5 text-sm font-medium text-[#697a79]">
              {stat.title}
            </p>

            <h3 className="mt-1 font-heading text-3xl font-bold tracking-tight text-[#152728]">
              {stat.value}
            </h3>

            <p className="mt-2 text-xs text-[#8b9997]">
              {stat.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
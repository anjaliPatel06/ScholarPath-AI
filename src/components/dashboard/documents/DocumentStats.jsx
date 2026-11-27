import {
  Files,
  ShieldCheck,
  Clock3,
  FileWarning,
} from "lucide-react";

export default function DocumentStats({ documents }) {
  const stats = [
    {
      label: "Total Documents",
      value: documents.length,
      note: "In your document vault",
      icon: Files,
      color: "bg-[#152728]/[0.07] text-[#152728]",
    },
    {
      label: "Verified",
      value: documents.filter((d) => d.status === "Verified").length,
      note: "Successfully verified",
      icon: ShieldCheck,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Under Review",
      value: documents.filter((d) => d.status === "Under Review").length,
      note: "Awaiting verification",
      icon: Clock3,
      color: "bg-amber-50 text-amber-600",
    },
    {
      label: "Missing",
      value: documents.filter((d) => d.status === "Missing").length,
      note: "Documents to upload",
      icon: FileWarning,
      color: "bg-rose-50 text-rose-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.label}
            className="group rounded-2xl border border-[#e6eae7] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#ffca43]/60 hover:shadow-lg hover:shadow-[#152728]/[0.05]"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-[#697a79]">
                  {stat.label}
                </p>
                <h3 className="mt-3 font-heading text-3xl font-bold text-[#152728]">
                  {String(stat.value).padStart(2, "0")}
                </h3>
              </div>

              <div className={`rounded-xl p-3 ${stat.color}`}>
                <Icon size={21} />
              </div>
            </div>

            <p className="mt-4 text-xs text-[#8b9997]">{stat.note}</p>
          </div>
        );
      })}
    </div>
  );
}
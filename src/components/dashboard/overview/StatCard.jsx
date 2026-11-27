
export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  iconBg = "bg-[#fff5d9]",
  iconColor = "text-[#b88713]",
}) {
  return (
    <div className="rounded-2xl border border-[#e6eae7] bg-white p-5 shadow-[0_3px_16px_rgba(21,39,40,0.04)] transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-[#697a79]">{title}</p>
          <h3 className="mt-3 text-3xl font-bold tracking-tight text-[#152728]">
            {value}
          </h3>
          <p className="mt-2 text-xs text-[#697a79]">{subtitle}</p>
        </div>

        <div className={`rounded-xl p-3 ${iconBg} ${iconColor}`}>
          <Icon size={22} strokeWidth={1.8} />
        </div>
      </div>
    </div>
  );
}

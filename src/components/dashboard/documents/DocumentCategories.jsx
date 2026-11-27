import {
  FolderOpen,
  IdCard,
  GraduationCap,
  Wallet,
  UserRound,
} from "lucide-react";

const categoryIcons = {
  All: FolderOpen,
  Identity: IdCard,
  Academic: GraduationCap,
  Financial: Wallet,
  Personal: UserRound,
};

export default function DocumentCategories({
  categories,
  activeCategory,
  setActiveCategory,
  documents,
}) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
      {categories.map((category) => {
        const Icon = categoryIcons[category.value];
        const count =
          category.value === "All"
            ? documents.length
            : documents.filter((d) => d.category === category.value).length;

        const active = activeCategory === category.value;

        return (
          <button
            key={category.value}
            onClick={() => setActiveCategory(category.value)}
            className={`rounded-2xl border p-4 text-left transition-all duration-200 ${
              active
                ? "border-[#152728] bg-[#152728] text-white shadow-lg shadow-[#152728]/10"
                : "border-[#e6eae7] bg-white text-[#152728] hover:-translate-y-0.5 hover:border-[#ffca43] hover:shadow-md"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div
                className={`rounded-xl p-2.5 ${
                  active
                    ? "bg-white/10 text-[#ffca43]"
                    : "bg-[#f2f5f2] text-[#152728]"
                }`}
              >
                <Icon size={19} />
              </div>

              <span
                className={`text-xs font-bold ${
                  active ? "text-[#ffca43]" : "text-[#697a79]"
                }`}
              >
                {String(count).padStart(2, "0")}
              </span>
            </div>

            <p
              className={`mt-4 text-sm font-semibold ${
                active ? "text-white" : "text-[#152728]"
              }`}
            >
              {category.name}
            </p>
          </button>
        );
      })}
    </div>
  );
}
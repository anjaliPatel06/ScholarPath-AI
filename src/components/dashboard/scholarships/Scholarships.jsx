
"use client";

import { useMemo, useState } from "react";
import { Bookmark, GraduationCap, SearchX } from "lucide-react";

import { scholarships } from "./scholarshipData";
import ScholarshipHeader from "./ScholarshipHeader";
import ScholarshipFilters from "./ScholarshipFilters";
import ScholarshipCard from "./ScholarshipCard";

export default function Scholarships() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("match");
  const [savedIds, setSavedIds] = useState([]);

  const toggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const filteredScholarships = useMemo(() => {
    let result = scholarships.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.provider.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || item.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sort === "match") {
      result.sort((a, b) => b.match - a.match);
    } else if (sort === "deadline") {
      result.sort(
        (a, b) =>
          new Date(a.deadline).getTime() -
          new Date(b.deadline).getTime()
      );
    } else if (sort === "amount") {
      result.sort((a, b) => b.amountValue - a.amountValue);
    }

    return result;
  }, [search, category, sort]);

  return (
    <div className="mx-auto max-w-[1500px] space-y-6">
      <ScholarshipHeader total={scholarships.length} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex items-center gap-3 rounded-2xl border border-[#e6eae7] bg-white p-4">
          <div className="rounded-xl bg-[#fff5d9] p-3 text-[#a47a13]">
            <GraduationCap size={21} />
          </div>
          <div>
            <p className="text-xl font-bold text-[#152728]">
              {scholarships.length}
            </p>
            <p className="text-xs text-[#697a79]">Available listings</p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-[#e6eae7] bg-white p-4">
          <div className="rounded-xl bg-[#eaf5ed] p-3 text-[#278653]">
            <Bookmark size={21} />
          </div>
          <div>
            <p className="text-xl font-bold text-[#152728]">
              {savedIds.length}
            </p>
            <p className="text-xs text-[#697a79]">Saved scholarships</p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-[#e6eae7] bg-white p-4">
          <div className="rounded-xl bg-[#f1edff] p-3 text-[#7655bd]">
            <GraduationCap size={21} />
          </div>
          <div>
            <p className="text-xl font-bold text-[#152728]">
              {scholarships.filter((item) => item.match >= 85).length}
            </p>
            <p className="text-xs text-[#697a79]">Strong profile matches</p>
          </div>
        </div>
      </div>

      <ScholarshipFilters
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
      />

      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-lg font-bold text-[#152728]">
              Explore Scholarships
            </h2>
            <p className="mt-1 text-xs text-[#697a79]">
              Showing {filteredScholarships.length} opportunities
            </p>
          </div>

          <button
            onClick={() => {
              setSearch("");
              setCategory("All");
              setSort("match");
            }}
            className="text-xs font-semibold text-[#9a761d] hover:underline"
          >
            Reset filters
          </button>
        </div>

        {filteredScholarships.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3">
            {filteredScholarships.map((item) => (
              <ScholarshipCard
                key={item.id}
                scholarship={item}
                saved={savedIds.includes(item.id)}
                onToggleSave={toggleSave}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#d9e0da] bg-white px-5 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f3f5f2] text-[#697a79]">
              <SearchX size={26} />
            </div>
            <h3 className="mt-4 font-heading font-bold text-[#152728]">
              No scholarships found
            </h3>
            <p className="mt-2 text-sm text-[#697a79]">
              Try another search term or select a different category.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
              className="mt-5 rounded-full bg-[#152728] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#203c3d]"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

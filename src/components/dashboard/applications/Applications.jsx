"use client";

import { useMemo, useState } from "react";
import ApplicationsHeader from "./ApplicationsHeader";
import ApplicationStats from "./ApplicationStats";
import ApplicationFilters from "./ApplicationFilters";
import ApplicationList from "./ApplicationList";
import { applicationData } from "./applicationData";

export default function Applications() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredApplications = useMemo(() => {
    return applicationData.filter((application) => {
      const matchesFilter =
        activeFilter === "All" || application.status === activeFilter;

      const searchText = search.toLowerCase();

      const matchesSearch =
        application.name.toLowerCase().includes(searchText) ||
        application.provider.toLowerCase().includes(searchText) ||
        application.id.toLowerCase().includes(searchText);

      return matchesFilter && matchesSearch;
    });
  }, [search, activeFilter]);

  return (
    <div className="space-y-8 pb-8">
      <ApplicationsHeader />

      <section>
        <div className="mb-5">
          <h2 className="font-heading text-xl font-bold text-[#152728]">
            Application Overview
          </h2>
          <p className="mt-1 text-sm text-[#697a79]">
            A quick snapshot of your scholarship application journey.
          </p>
        </div>

        <ApplicationStats />
      </section>

      <section className="space-y-5">
        <ApplicationFilters
          search={search}
          setSearch={setSearch}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
        />

        <ApplicationList applications={filteredApplications} />
      </section>

      <p className="text-center text-xs text-[#8b9997]">
        Showing sample application data for UI preview.
      </p>
    </div>
  );
}
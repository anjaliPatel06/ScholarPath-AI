import AdminHeader from "./AdminHeader";
import AdminStats from "./AdminStats";
import ApplicationAnalytics from "./ApplicationAnalytics";
import RecentApplications from "./RecentApplications";

import {
  adminStats,
  applicationAnalytics,
  recentApplications,
} from "./adminData";

export default function AdminDashboard() {
  return (
    <div className="space-y-7 pb-8">
      <AdminHeader />

      <section className="space-y-5">
        <div>
          <h2 className="font-heading text-xl font-bold text-[#152728]">
            Platform Overview
          </h2>
          <p className="mt-1 text-sm text-[#697a79]">
            A quick look at your scholarship platform performance.
          </p>
        </div>

        <AdminStats stats={adminStats} />
      </section>

      <section>
        <ApplicationAnalytics data={applicationAnalytics} />
      </section>

      <section>
        <RecentApplications applications={recentApplications} />
      </section>

      <p className="text-center text-xs text-[#8b9997]">
        Dashboard data shown is for UI preview only.
      </p>
    </div>
  );
}
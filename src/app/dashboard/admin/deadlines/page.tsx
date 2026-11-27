import DashboardLayout from "@/components/dashboard/DashboardLayout";
import AdminDeadlines from "@/components/dashboard/admin/deadlines/AdminDeadlines";

export default function AdminDeadlinesPage() {
  const admin = {
    name: "Administrator",
    email: "admin@scholarpath.ai",
  };

  return (
    <DashboardLayout role="admin" user={admin}>
      <AdminDeadlines />
    </DashboardLayout>
  );
}

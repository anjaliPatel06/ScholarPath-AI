import DashboardLayout from "@/components/dashboard/DashboardLayout";
import AdminDashboard from "@/components/dashboard/admin/AdminDashboard";

export default function AdminDashboardPage() {
  const admin = {
    name: "Administrator",
    email: "admin@scholarpath.ai",
  };

  return (
    <DashboardLayout role="admin" user={admin}>
      <AdminDashboard />
    </DashboardLayout>
  );
}
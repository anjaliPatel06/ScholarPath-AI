import DashboardLayout from "@/components/dashboard/DashboardLayout";
import AdminProviders from "@/components/dashboard/admin/providers/AdminProviders";

export default function AdminProvidersPage() {
  const admin = {
    name: "Administrator",
    email: "admin@scholarpath.ai",
  };

  return (
    <DashboardLayout role="admin" user={admin}>
      <AdminProviders />
    </DashboardLayout>
  );
}

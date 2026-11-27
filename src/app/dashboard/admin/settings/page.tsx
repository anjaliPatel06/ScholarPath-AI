import DashboardLayout from "@/components/dashboard/DashboardLayout";
import AdminSettings from "@/components/dashboard/admin/settings/AdminSettings";

export default function AdminSettingsPage() {
  const admin = {
    name: "Administrator",
    email: "admin@scholarpath.ai",
  };

  return (
    <DashboardLayout role="admin" user={admin}>
      <AdminSettings admin={admin} />
    </DashboardLayout>
  );
}

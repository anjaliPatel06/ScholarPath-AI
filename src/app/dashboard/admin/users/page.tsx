import DashboardLayout from "@/components/dashboard/DashboardLayout";
import AdminUsers from "@/components/dashboard/admin/users/AdminUsers";

export default function AdminUsersPage() {
  const admin = {
    name: "Administrator",
    email: "admin@scholarpath.ai",
  };

  return (
    <DashboardLayout role="admin" user={admin}>
      <AdminUsers />
    </DashboardLayout>
  );
}

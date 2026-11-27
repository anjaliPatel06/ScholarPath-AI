import DashboardLayout from "@/components/dashboard/DashboardLayout";
import AdminScholarships from "@/components/dashboard/admin/scholarships/AdminScholarships";

export default function AdminScholarshipsPage() {
  const admin = {
    name: "Administrator",
    email: "admin@scholarpath.ai",
  };

  return (
    <DashboardLayout role="admin" user={admin}>
      <AdminScholarships />
    </DashboardLayout>
  );
}

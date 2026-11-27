import DashboardLayout from "@/components/dashboard/DashboardLayout";
import AdminVerification from "@/components/dashboard/admin/verification/AdminVerification";

export default function AdminVerificationPage() {
  const admin = {
    name: "Administrator",
    email: "admin@scholarpath.ai",
  };

  return (
    <DashboardLayout role="admin" user={admin}>
      <AdminVerification />
    </DashboardLayout>
  );
}

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import AdminDocumentReview from "@/components/dashboard/admin/documents/AdminDocumentReview";

export default function AdminDocumentReviewPage() {
  const admin = {
    name: "Administrator",
    email: "admin@scholarpath.ai",
  };

  return (
    <DashboardLayout role="admin" user={admin}>
      <AdminDocumentReview />
    </DashboardLayout>
  );
}

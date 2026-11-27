import DashboardLayout from "@/components/dashboard/DashboardLayout";
import DocumentVault from "@/components/dashboard/documents/DocumentVault";

export default function DocumentsPage() {
  const user = {
    name: "Anjali",
    email: "student@example.com",
  };

  return (
    <DashboardLayout user={user}>
      <DocumentVault />
    </DashboardLayout>
  );
}
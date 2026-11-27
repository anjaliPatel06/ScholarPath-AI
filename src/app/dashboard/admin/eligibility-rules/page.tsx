import DashboardLayout from "@/components/dashboard/DashboardLayout";
import AdminEligibilityRules from "@/components/dashboard/admin/eligibility-rules/AdminEligibilityRules";

export default function AdminEligibilityRulesPage() {
  const admin = {
    name: "Administrator",
    email: "admin@scholarpath.ai",
  };

  return (
    <DashboardLayout role="admin" user={admin}>
      <AdminEligibilityRules />
    </DashboardLayout>
  );
}

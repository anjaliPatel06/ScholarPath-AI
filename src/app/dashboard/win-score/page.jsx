
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import WinScore from "@/components/dashboard/win-score/WinScore";

export default function WinScorePage() {
  const user = {
    name: "Anjali",
    email: "student@example.com",
  };

  return (
    <DashboardLayout user={user}>
      <WinScore />
    </DashboardLayout>
  );
}

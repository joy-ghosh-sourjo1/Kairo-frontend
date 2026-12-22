import { AppShell } from "@/components/dashboard/app-shell";
import { DashboardAuthGuard } from "@/components/dashboard/auth-guard";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardAuthGuard>
      <AppShell>{children}</AppShell>
    </DashboardAuthGuard>
  );
}

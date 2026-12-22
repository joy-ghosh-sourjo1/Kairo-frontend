import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Overview of your team's tasks, due dates, progress, reminders, and recent activity.",
};

export default function DashboardHomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

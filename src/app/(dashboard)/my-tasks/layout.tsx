import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Tasks",
  description: "Manage your personal tasks, set reminders, and track progress.",
};

export default function MyTaskLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

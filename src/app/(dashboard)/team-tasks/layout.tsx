import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Team Tasks",
  description:
    "Track delegated team tasks, priorities, assignees, and due dates.",
};

export default function TeamTasksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

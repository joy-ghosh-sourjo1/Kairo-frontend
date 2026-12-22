import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Tasks",
  description: "View and manage tasks assigned to you or created by you.",
};

export default function MyTasksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

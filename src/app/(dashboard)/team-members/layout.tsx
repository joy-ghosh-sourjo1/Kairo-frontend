import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Team Members",
  description: "Manage team members, active status, and task assignees.",
};

export default function TeamMembersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

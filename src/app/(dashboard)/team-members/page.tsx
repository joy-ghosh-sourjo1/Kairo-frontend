"use client";

import * as React from "react";
import { toast } from "sonner";
import { AddMemberModal } from "@/components/dashboard/team/member-modal";
import { TeamMemberTable } from "@/components/dashboard/team/member-table";
import { DashboardApi, type ApiTeamMember } from "@/lib/api/dashboardApi";
import { getErrorMessage } from "@/lib/apiClient";
import { useQuery } from "@tanstack/react-query";

export default function TeamMembersPage() {
  const {
    data: members = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["team-members"], // Ei key diye cache & auto-refresh hobe
    queryFn: async () => {
      const response = await DashboardApi.allMembers();
      // Backend jodi direct array pathay tahole Array.isArray(response) ? response : []
      return Array.isArray(response?.data)
        ? (response.data as ApiTeamMember[])
        : [];
    },
  });

  React.useEffect(() => {
    if (isError) {
      toast.error(getErrorMessage(error, "Failed to load team members"));
    }
  }, [isError, error]);

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
            My Team Members ({members.length})
          </h1>
          <p className="text-[13px] text-muted-foreground">
            Add teammates and view your team member list.
          </p>
        </div>

        <AddMemberModal />
      </header>

      <TeamMemberTable members={members} loading={isLoading} />
    </div>
  );
}

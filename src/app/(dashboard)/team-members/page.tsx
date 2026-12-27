"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { Search } from "lucide-react";
import { toast } from "sonner";
import { AddMember } from "@/components/dashboard/team/add-member";
import { TeamMemberTable } from "@/components/dashboard/team/member-table";
import { DashboardApi, type ApiTeamMember } from "@/lib/api/dashboardApi";
import { getErrorMessage } from "@/lib/apiClient";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "cn";

type FilterStatus = "all" | "active" | "inactive";

export default function TeamMembersPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterStatus>("all");

  const {
    data: members = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["team-members"],
    queryFn: async () => {
      const response = await DashboardApi.allMembers();
      return Array.isArray(response?.data)
        ? (response.data as ApiTeamMember[])
        : [];
    },
  });

  useEffect(() => {
    if (isError) {
      toast.error(getErrorMessage(error, "Failed to load team members"));
    }
  }, [isError, error]);

  const filteredMembers = useMemo(() => {
    let result = members;

    if (filter === "active") {
      result = result.filter((m) => m.is_active);
    } else if (filter === "inactive") {
      result = result.filter((m) => !m.is_active);
    }

    const q = search.trim().toLowerCase();
    if (q) {
      result = result.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.email.toLowerCase().includes(q) ||
          (m.dept ?? "").toLowerCase().includes(q) ||
          (m.designation ?? "").toLowerCase().includes(q)
      );
    }

    return result;
  }, [members, filter, search]);

  const FILTERS: { label: string; value: FilterStatus }[] = [
    { label: "All", value: "all" },
    { label: "Active", value: "active" },
    { label: "Inactive", value: "inactive" },
  ];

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

        <AddMember />
      </header>

      {/* Search + Filter bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Search */}
        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            placeholder="Search by name, email, dept..."
            aria-label="Search team members"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-9 rounded-lg border border-input bg-background pl-9 pr-3 text-[13px] focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
          />
        </div>

        {/* Filter buttons */}
        <div className="grid w-full grid-cols-3 gap-1 rounded-lg border border-border bg-muted/40 p-1 sm:flex sm:w-auto sm:items-center sm:gap-1.5">
          {FILTERS.map(({ label, value }) => (
            <Button
              key={value}
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setFilter(value)}
              className={cn(
                "h-7 w-full rounded-md px-3 text-xs font-medium transition-colors sm:w-auto",
                filter === value
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>

      <TeamMemberTable
        members={filteredMembers}
        loading={isLoading}
        emptyMessage={
          search.trim() || filter !== "all"
            ? "No members match your search or filter."
            : "No team members yet"
        }
      />
    </div>
  );
}

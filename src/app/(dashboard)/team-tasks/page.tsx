"use client";

import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { AddTask } from "@/components/dashboard/task/add-task";
import {
  TaskFiltersBar,
  type FilterPriority,
} from "@/components/dashboard/task/task-filters";
import { TaskTable } from "@/components/dashboard/task/task-table";
import {
  DashboardApi,
  type ApiTeamTask,
  type TeamTaskStatus,
} from "@/lib/api/dashboardApi";
import { getErrorMessage } from "@/lib/apiClient";

type FilterStatus = "all" | TeamTaskStatus;

const TEAM_TASK_STATUS_OPTIONS: { label: string; value: FilterStatus }[] = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Completed", value: "completed" },
  { label: "Cancelled", value: "cancelled" },
];

export default function TeamTasksPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<FilterStatus>("all");
  const [priorityFilter, setPriorityFilter] = useState<FilterPriority>("all");

  const {
    data: tasks = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["team-tasks"],
    queryFn: async () => {
      const response = await DashboardApi.allTeamTasks();
      return Array.isArray(response?.data)
        ? (response.data as ApiTeamTask[])
        : [];
    },
  });

  const errorMessage = isError
    ? getErrorMessage(error, "Failed to load team tasks")
    : null;

  useEffect(() => {
    if (isError) {
      toast.error(getErrorMessage(error, "Failed to load team tasks"));
    }
  }, [isError, error]);

  const filteredTasks = useMemo(() => {
    let result = tasks;

    if (statusFilter !== "all") {
      result = result.filter((task) => task.status === statusFilter);
    }

    if (priorityFilter !== "all") {
      result = result.filter((task) => task.priority === priorityFilter);
    }

    const q = search.trim().toLowerCase();
    if (q) {
      result = result.filter(
        (task) =>
          task.title.toLowerCase().includes(q) ||
          (task.description ?? "").toLowerCase().includes(q) ||
          task.assignee_name.toLowerCase().includes(q)
      );
    }

    return result;
  }, [tasks, statusFilter, priorityFilter, search]);

  const hasActiveFilters =
    Boolean(search.trim()) ||
    statusFilter !== "all" ||
    priorityFilter !== "all";

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
            My Team Tasks ({tasks.length})
          </h1>
          <p className="text-[13px] text-muted-foreground">
            Assign tasks to teammates, track progress, and schedule reminders.
          </p>
        </div>

        <AddTask invalidateQueryKey={["team-tasks"]} />
      </header>

      <TaskFiltersBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search by title, assignee..."
        priority={priorityFilter}
        onPriorityChange={setPriorityFilter}
        status={statusFilter}
        onStatusChange={setStatusFilter}
        statusOptions={TEAM_TASK_STATUS_OPTIONS}
      />

      <TaskTable
        tasks={filteredTasks}
        mode="team"
        loading={isLoading}
        error={errorMessage}
        onRetry={() => {
          void refetch();
        }}
        emptyMessage={
          hasActiveFilters
            ? "No tasks match your search or filter."
            : "No team tasks yet"
        }
      />
    </div>
  );
}

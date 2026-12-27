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
import { DashboardApi, type ApiMyTask } from "@/lib/api/dashboardApi";
import { getErrorMessage } from "@/lib/apiClient";
import { useAuth } from "@/lib/auth/authProvider";

type MyTaskFilterStatus = "all" | "pending" | "completed" | "cancelled";

const MY_TASK_STATUS_OPTIONS: { label: string; value: MyTaskFilterStatus }[] = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Completed", value: "completed" },
  { label: "Cancelled", value: "cancelled" },
];

export default function MyTasksPage() {
  const { user } = useAuth();
  const currentUserId = user?.id;
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<MyTaskFilterStatus>("all");
  const [priorityFilter, setPriorityFilter] = useState<FilterPriority>("all");

  const {
    data: tasks = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["my-tasks"],
    queryFn: async () => {
      const response = await DashboardApi.myTasks();
      return Array.isArray(response?.data)
        ? (response.data as ApiMyTask[])
        : [];
    },
  });

  const errorMessage = isError
    ? getErrorMessage(error, "Failed to load your tasks")
    : null;

  useEffect(() => {
    if (isError) {
      toast.error(getErrorMessage(error, "Failed to load your tasks"));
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
      result = result.filter((task) => {
        const displayAssigner =
          currentUserId && task.assigner_id === currentUserId
            ? "self"
            : task.assigner_name.toLowerCase();
        return (
          task.title.toLowerCase().includes(q) ||
          task.assigner_name.toLowerCase().includes(q) ||
          displayAssigner.includes(q)
        );
      });
    }

    return result;
  }, [tasks, statusFilter, priorityFilter, search, currentUserId]);

  const hasActiveFilters =
    Boolean(search.trim()) ||
    statusFilter !== "all" ||
    priorityFilter !== "all";

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
            My Tasks ({tasks.length})
          </h1>
          <p className="text-[13px] text-muted-foreground">
            Tasks assigned to you
          </p>
        </div>

        <AddTask hideAssignee invalidateQueryKey={["my-tasks"]} />
      </header>

      <TaskFiltersBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search by title or assigner..."
        priority={priorityFilter}
        onPriorityChange={setPriorityFilter}
        status={statusFilter}
        onStatusChange={setStatusFilter}
        statusOptions={MY_TASK_STATUS_OPTIONS}
      />

      <TaskTable
        tasks={filteredTasks}
        mode="my"
        currentUserId={currentUserId}
        loading={isLoading}
        error={errorMessage}
        onRetry={() => {
          void refetch();
        }}
        emptyMessage={
          hasActiveFilters
            ? "No tasks match your search or filter."
            : "No tasks assigned to you yet"
        }
      />
    </div>
  );
}

"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AlertCircle, Loader2, Plus } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  DashboardApi,
  type ApiTeamMember,
  type CreateTeamTaskPayload,
  type TeamTaskPriority,
} from "@/lib/api/dashboardApi";
import { getErrorMessage } from "@/lib/apiClient";
import { useAuth } from "@/lib/auth/authProvider";

interface AddTaskProps {
  trigger?: React.ReactElement;
  hideAssignee?: boolean;
  invalidateQueryKey?: string[];
}

const PRIORITY_ITEMS: Record<TeamTaskPriority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

export function AddTask({
  trigger,
  hideAssignee = false,
  invalidateQueryKey = ["team-tasks"],
}: AddTaskProps) {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [priority, setPriority] = useState<TeamTaskPriority>("medium");
  const [assigneeIds, setAssigneeIds] = useState<string[]>([]);
  const [formError, setFormError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const queryClient = useQueryClient();

  const { data: members = [], isLoading: membersLoading } = useQuery({
    queryKey: ["team-members"],
    enabled: !hideAssignee,
    queryFn: async () => {
      const response = await DashboardApi.allMembers();
      return Array.isArray(response?.data)
        ? (response.data as ApiTeamMember[])
        : [];
    },
  });

  const activeMembers = useMemo(
    () => members.filter((member) => member.is_active),
    [members]
  );

  const memberNameById = useMemo(() => {
    const map: Record<string, string> = {};
    for (const member of members) {
      map[member.id] = member.name;
    }
    return map;
  }, [members]);

  function resetForm() {
    formRef.current?.reset();
    setPriority("medium");
    setAssigneeIds([]);
    setFormError(null);
  }

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) {
      resetForm();
    }
  }

  const { mutate: addTask, isPending } = useMutation({
    mutationFn: (payload: CreateTeamTaskPayload) =>
      DashboardApi.addTeamTask(payload),

    onSuccess: async (_data, variables) => {
      toast.success("Task added", {
        description: hideAssignee
          ? `"${variables.title}" has been created.`
          : `"${variables.title}" has been assigned.`,
      });

      resetForm();
      await queryClient.invalidateQueries({ queryKey: invalidateQueryKey });
      setOpen(false);
    },

    onError: (error) => {
      setFormError(getErrorMessage(error, "Unable to add task"));
    },
  });

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const data = new FormData(event.currentTarget);
    const title = String(data.get("title") ?? "").trim();
    const description = String(data.get("description") ?? "").trim();
    const rawDueDate = String(data.get("dueDate") ?? "").trim();

    if (!title) {
      setFormError("Title is required.");
      return;
    }

    let resolvedAssigneeIds = assigneeIds;
    if (hideAssignee) {
      if (!user?.id) {
        setFormError("Unable to identify the logged-in user.");
        return;
      }
      resolvedAssigneeIds = [user.id];
    } else {
      if (!rawDueDate) {
        setFormError("Due date is required.");
        return;
      }
      if (resolvedAssigneeIds.length === 0) {
        setFormError("Please select at least one team member.");
        return;
      }
    }

    const payload: CreateTeamTaskPayload = {
      title,
      description,
      priority,
      dueDate: rawDueDate ? rawDueDate : null,
      assigneeIds: resolvedAssigneeIds,
    };

    addTask(payload);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          trigger ?? (
            <Button className="w-full gap-2 sm:w-auto">
              <Plus className="size-4" />
              Add Task
            </Button>
          )
        }
      />

      <DialogContent className="max-h-[90vh] w-full max-w-[calc(100%-2rem)] gap-0 overflow-y-auto rounded-xl border border-border bg-card p-0 shadow-xl sm:max-w-md">
        <DialogHeader className="border-b border-border px-6 py-4 pr-12">
          <DialogTitle className="font-sans text-base font-semibold normal-case tracking-normal text-foreground">
            Add Task
          </DialogTitle>
          <DialogDescription className="text-[13px] text-muted-foreground">
            {hideAssignee
              ? "Create a personal task assigned to you."
              : "Create a task and assign it to your teammates."}
          </DialogDescription>
        </DialogHeader>

        <div className="p-6">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
          >
            {formError ? (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-xs text-destructive"
              >
                <AlertCircle className="mt-0.5 size-4 shrink-0" />
                <span>{formError}</span>
              </div>
            ) : null}

            {/* Title * */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="add-task-title" className="text-xs font-medium">
                Title <span className="text-destructive">*</span>
              </Label>
              <Input
                id="add-task-title"
                name="title"
                required
                disabled={isPending}
                placeholder="e.g. Test task"
                className="h-9"
              />
            </div>

            {/* Description */}
            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="add-task-description"
                className="text-xs font-medium"
              >
                Description
              </Label>
              <Textarea
                id="add-task-description"
                name="description"
                disabled={isPending}
                placeholder="Write task details..."
                rows={3}
                className="resize-none"
              />
            </div>

            {/* Priority & Due Date */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor="add-task-priority"
                  className="text-xs font-medium"
                >
                  Priority <span className="text-destructive">*</span>
                </Label>
                <Select
                  items={PRIORITY_ITEMS}
                  value={priority}
                  onValueChange={(value) => {
                    if (value) setPriority(value as TeamTaskPriority);
                  }}
                  disabled={isPending}
                >
                  <SelectTrigger
                    id="add-task-priority"
                    className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm"
                  >
                    <SelectValue placeholder="Select priority">
                      {(value: TeamTaskPriority | null) =>
                        value ? PRIORITY_ITEMS[value] : "Select priority"
                      }
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent className="rounded-lg border border-border">
                    <SelectItem value="low" className="rounded-md text-sm">
                      Low
                    </SelectItem>
                    <SelectItem value="medium" className="rounded-md text-sm">
                      Medium
                    </SelectItem>
                    <SelectItem value="high" className="rounded-md text-sm">
                      High
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="add-task-due" className="text-xs font-medium">
                  Due Date{" "}
                  {!hideAssignee ? (
                    <span className="text-destructive">*</span>
                  ) : null}
                </Label>
                <Input
                  id="add-task-due"
                  name="dueDate"
                  type="date"
                  required={!hideAssignee}
                  disabled={isPending}
                  className="h-9"
                />
              </div>
            </div>

            {/* Assignee (hidden on /my-tasks) */}
            {!hideAssignee ? (
              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor="add-task-assignees"
                  className="text-xs font-medium"
                >
                  Assign To <span className="text-destructive">*</span>
                </Label>
                <Select
                  multiple
                  items={memberNameById}
                  value={assigneeIds}
                  onValueChange={(values) => setAssigneeIds(values)}
                  disabled={isPending || membersLoading}
                >
                  <SelectTrigger
                    id="add-task-assignees"
                    className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm"
                  >
                    <SelectValue
                      placeholder={
                        membersLoading
                          ? "Loading team members..."
                          : "Select team member(s)"
                      }
                    >
                      {(selectedIds: string[]) => {
                        if (
                          !Array.isArray(selectedIds) ||
                          selectedIds.length === 0
                        ) {
                          return membersLoading
                            ? "Loading team members..."
                            : "Select team member(s)";
                        }
                        const names = selectedIds
                          .map((id) => memberNameById[id])
                          .filter(Boolean);
                        return names.length > 0
                          ? names.join(", ")
                          : `${selectedIds.length} selected`;
                      }}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent className="rounded-lg border border-border">
                    {activeMembers.length === 0 ? (
                      <div className="px-3 py-2 text-xs text-muted-foreground">
                        {membersLoading
                          ? "Loading team members..."
                          : "No active team members"}
                      </div>
                    ) : (
                      activeMembers.map((member) => (
                        <SelectItem
                          key={member.id}
                          value={member.id}
                          className="rounded-md text-sm"
                        >
                          {member.name}
                        </SelectItem>
                      ))
                    )}
                  </SelectContent>
                </Select>
              </div>
            ) : null}

            {/* Modal Footer */}
            <div className="-mx-6 -mb-6 mt-2 flex flex-col-reverse gap-2 border-t border-border bg-muted/40 px-6 py-4 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleOpenChange(false)}
                disabled={isPending}
                className="w-full sm:w-auto"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isPending}
                className="w-full gap-2 sm:w-auto"
              >
                {isPending ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Plus className="size-4" />
                )}
                Add Task
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}

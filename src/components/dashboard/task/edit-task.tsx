"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AlertCircle, BellRing, Loader2, Pencil, Save, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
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
  type ApiMyTask,
  type ApiTeamTask,
  type TeamTaskPriority,
  type UpdateTaskPayload,
} from "@/lib/api/dashboardApi";
import { getErrorMessage } from "@/lib/apiClient";

export type EditableTask = ApiTeamTask | ApiMyTask;

const PRIORITY_ITEMS: { value: TeamTaskPriority; label: string }[] = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

interface EditTaskDialogProps {
  task: EditableTask;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EditTaskDialog({
  task,
  open,
  onOpenChange,
}: EditTaskDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] w-full max-w-[calc(100%-2rem)] gap-0 overflow-y-auto rounded-xl border border-border bg-card p-0 shadow-xl sm:max-w-md">
        <DialogHeader className="border-b border-border px-6 py-4 pr-12">
          <DialogTitle className="font-sans text-base font-semibold normal-case tracking-normal text-foreground">
            Edit Task
          </DialogTitle>
          <DialogDescription className="text-[13px] text-muted-foreground">
            Update task title, description, priority, or due date.
          </DialogDescription>
        </DialogHeader>

        <div className="p-6">
          <EditTaskForm
            key={`${task.assignment_id}-${task.title}-${task.priority}-${task.due_date ?? ""}`}
            task={task}
            onClose={() => onOpenChange(false)}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function DeleteTaskDialog({
  task,
  open,
  onOpenChange,
}: EditTaskDialogProps) {
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: () => DashboardApi.deleteTask(task.task_id),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["my-tasks"] }),
        queryClient.invalidateQueries({ queryKey: ["team-tasks"] }),
      ]);
      toast.success("Task deleted", {
        description: `"${task.title}" has been deleted.`,
      });
      setDeleteError(null);
      onOpenChange(false);
    },
    onError: (error) => {
      const message = getErrorMessage(error, "Unable to delete task");
      setDeleteError(message);
      toast.error(message);
    },
  });

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      setDeleteError(null);
    }
    onOpenChange(nextOpen);
  }

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogContent className="rounded-xl border border-border bg-card p-6 sm:max-w-md">
        <AlertDialogHeader>
          <AlertDialogMedia className="size-10 rounded-full bg-destructive/10 text-destructive">
            <Trash2 className="size-5" aria-hidden="true" />
          </AlertDialogMedia>
          <AlertDialogTitle className="font-sans text-base font-semibold normal-case tracking-normal">
            Delete task?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-[13px]">
            Are you sure you want to delete &quot;{task.title}&quot;? This
            action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        {deleteError ? (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" />
            <span>{deleteError}</span>
          </div>
        ) : null}

        <AlertDialogFooter className="border-t border-border pt-4">
          <AlertDialogCancel
            disabled={deleteMutation.isPending}
            className="h-9 rounded-lg px-4 text-sm font-medium normal-case tracking-normal"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            disabled={deleteMutation.isPending}
            onClick={(e) => {
              e.preventDefault();
              setDeleteError(null);
              deleteMutation.mutate();
            }}
            className="h-9 rounded-lg bg-destructive px-4 text-sm font-medium normal-case tracking-normal text-white hover:bg-destructive/90 dark:bg-destructive dark:text-white"
          >
            {deleteMutation.isPending ? "Deleting..." : "Delete Task"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

interface EditTaskProps {
  task: ApiTeamTask;
  variant?: "icons" | "buttons";
}

export function EditTask({ task, variant = "icons" }: EditTaskProps) {
  const [editOpen, setEditOpen] = useState(false);
  const [reminderOpen, setReminderOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  return (
    <>
      {variant === "buttons" ? (
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setEditOpen(true)}
            className="h-8 gap-1.5 rounded-lg bg-card px-3 text-xs font-medium normal-case tracking-normal"
          >
            <Pencil className="size-3.5" aria-hidden="true" />
            Edit
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setReminderOpen(true)}
            className="h-8 gap-1.5 rounded-lg bg-card px-3 text-xs font-medium normal-case tracking-normal"
          >
            <BellRing className="size-3.5" aria-hidden="true" />
            Set Reminder
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setDeleteOpen(true)}
            className="h-8 gap-1.5 rounded-lg bg-card px-3 text-xs font-medium normal-case tracking-normal text-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 className="size-3.5" aria-hidden="true" />
            Delete
          </Button>
        </div>
      ) : (
        <div className="inline-flex items-center justify-end gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={`Edit ${task.title}`}
            title="Edit task"
            onClick={() => setEditOpen(true)}
            className="text-muted-foreground hover:text-foreground"
          >
            <Pencil className="size-4" aria-hidden="true" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={`Set reminder for ${task.title}`}
            title="Set reminder"
            onClick={() => setReminderOpen(true)}
            className="text-muted-foreground hover:bg-primary/10 hover:text-primary"
          >
            <BellRing className="size-4" aria-hidden="true" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={`Delete ${task.title}`}
            title="Delete task"
            onClick={() => setDeleteOpen(true)}
            className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 className="size-4" aria-hidden="true" />
          </Button>
        </div>
      )}

      {/* Shared Edit Task Dialog */}
      <EditTaskDialog
        task={task}
        open={editOpen}
        onOpenChange={setEditOpen}
      />

      {/* Set Reminder Dialog */}
      <Dialog open={reminderOpen} onOpenChange={setReminderOpen}>
        <DialogContent className="max-h-[90vh] w-full max-w-[calc(100%-2rem)] gap-0 overflow-y-auto rounded-xl border border-border bg-card p-0 shadow-xl sm:max-w-sm">
          <DialogHeader className="border-b border-border px-6 py-4 pr-12">
            <DialogTitle className="font-sans text-base font-semibold normal-case tracking-normal text-foreground">
              Set Reminder
            </DialogTitle>
            <DialogDescription className="truncate text-[13px] text-muted-foreground">
              {task.title} · {task.assignee_name}
            </DialogDescription>
          </DialogHeader>

          <div className="p-6">
            <ReminderForm
              key={task.assignment_id}
              task={task}
              onClose={() => setReminderOpen(false)}
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* Shared Delete Confirmation Dialog */}
      <DeleteTaskDialog
        task={task}
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
      />
    </>
  );
}

interface EditTaskFormProps {
  task: EditableTask;
  onClose: () => void;
}

function EditTaskForm({ task, onClose }: EditTaskFormProps) {
  const [priority, setPriority] = useState<TeamTaskPriority>(task.priority);
  const [formError, setFormError] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const { mutate: updateTask, isPending } = useMutation({
    mutationFn: (payload: UpdateTaskPayload) =>
      DashboardApi.editTask(task.task_id, payload),
    onSuccess: async (_data, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["my-tasks"] }),
        queryClient.invalidateQueries({ queryKey: ["team-tasks"] }),
      ]);
      toast.success("Task updated", {
        description: `Saved changes to "${variables.title}".`,
      });
      onClose();
    },
    onError: (error) => {
      setFormError(getErrorMessage(error, "Unable to update task"));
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

    updateTask({
      title,
      description,
      priority,
      dueDate: rawDueDate ? rawDueDate : null,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {formError ? (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-xs text-destructive"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <span>{formError}</span>
        </div>
      ) : null}

      {/* Title */}
      <div className="flex flex-col gap-1.5">
        <Label
          htmlFor={`edit-task-title-${task.assignment_id}`}
          className="text-xs font-medium"
        >
          Title <span className="text-destructive">*</span>
        </Label>
        <Input
          id={`edit-task-title-${task.assignment_id}`}
          name="title"
          defaultValue={task.title}
          required
          disabled={isPending}
          placeholder="Enter task title"
          className="h-9"
        />
      </div>

      {/* Description */}
      <div className="flex flex-col gap-1.5">
        <Label
          htmlFor={`edit-task-desc-${task.assignment_id}`}
          className="text-xs font-medium"
        >
          Description
        </Label>
        <Textarea
          id={`edit-task-desc-${task.assignment_id}`}
          name="description"
          defaultValue={task.description ?? ""}
          disabled={isPending}
          placeholder="Add task details..."
          rows={3}
          className="resize-none"
        />
      </div>

      {/* Priority & Due Date */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label
            htmlFor={`edit-task-priority-${task.assignment_id}`}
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
              id={`edit-task-priority-${task.assignment_id}`}
              className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm"
            >
              <SelectValue placeholder="Select priority">
                {(value: TeamTaskPriority | null) =>
                  PRIORITY_ITEMS.find((item) => item.value === value)?.label ??
                  "Select priority"
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="rounded-lg border border-border">
              {PRIORITY_ITEMS.map((item) => (
                <SelectItem
                  key={item.value}
                  value={item.value}
                  className="rounded-md text-sm"
                >
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label
            htmlFor={`edit-task-due-${task.assignment_id}`}
            className="text-xs font-medium"
          >
            Due Date
          </Label>
          <Input
            id={`edit-task-due-${task.assignment_id}`}
            name="dueDate"
            type="date"
            defaultValue={task.due_date ? task.due_date.slice(0, 10) : ""}
            disabled={isPending}
            className="h-9"
          />
        </div>
      </div>

      {/* Modal Footer */}
      <div className="-mx-6 -mb-6 mt-2 flex flex-col-reverse gap-2 border-t border-border bg-muted/40 px-6 py-4 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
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
            <Save className="size-4" />
          )}
          Save Changes
        </Button>
      </div>
    </form>
  );
}

interface ReminderFormProps {
  task: ApiTeamTask;
  onClose: () => void;
}

function ReminderForm({ task, onClose }: ReminderFormProps) {
  const defaultDate = task.due_date
    ? task.due_date.slice(0, 10)
    : new Date().toISOString().slice(0, 10);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const date = String(data.get("reminderDate") ?? "").trim();
    const time = String(data.get("reminderTime") ?? "").trim();

    if (!date) {
      toast.error("Please choose a reminder date");
      return;
    }

    toast.success("Reminder scheduled", {
      description: `Reminder set for "${task.title}" (${task.assignee_name}) on ${date}${time ? ` at ${time}` : ""}.`,
    });
    onClose();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label
          htmlFor={`reminder-date-${task.assignment_id}`}
          className="text-xs font-medium"
        >
          Date <span className="text-destructive">*</span>
        </Label>
        <Input
          id={`reminder-date-${task.assignment_id}`}
          name="reminderDate"
          type="date"
          defaultValue={defaultDate}
          required
          className="h-9"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label
          htmlFor={`reminder-time-${task.assignment_id}`}
          className="text-xs font-medium"
        >
          Time
        </Label>
        <Input
          id={`reminder-time-${task.assignment_id}`}
          name="reminderTime"
          type="time"
          defaultValue="09:00"
          className="h-9"
        />
      </div>

      <div className="-mx-6 -mb-6 mt-2 flex flex-col-reverse gap-2 border-t border-border bg-muted/40 px-6 py-4 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          className="w-full sm:w-auto"
        >
          Cancel
        </Button>
        <Button type="submit" className="w-full gap-2 sm:w-auto">
          <BellRing className="size-4" />
          Save Reminder
        </Button>
      </div>
    </form>
  );
}

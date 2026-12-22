"use client";

import * as React from "react";
import { toast } from "sonner";
import { Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { CURRENT_USER, TEAM_MEMBERS, type TaskItem } from "./data";

const ALL_ASSIGNEES = [CURRENT_USER, ...TEAM_MEMBERS];
const ASSIGNEE_ITEMS = ALL_ASSIGNEES.map((m) => ({
  value: m.id,
  label: m.name,
}));
const PRIORITY_ITEMS = [
  { value: "High", label: "High" },
  { value: "Medium", label: "Medium" },
  { value: "Low", label: "Low" },
];
const STATUS_ITEMS = [
  { value: "To Do", label: "To Do" },
  { value: "In Progress", label: "In Progress" },
  { value: "Done", label: "Done" },
  { value: "Overdue", label: "Overdue" },
];

export function TaskSheet({
  trigger,
  task,
}: {
  trigger: React.ReactElement;
  task?: TaskItem;
}) {
  const isEdit = Boolean(task);

  return (
    <Sheet>
      <SheetTrigger render={trigger} />
      <SheetContent
        side="right"
        showCloseButton={false}
        className="w-full max-w-md border-l border-border bg-card p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b border-border px-6 py-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <SheetTitle className="font-sans text-base font-semibold normal-case tracking-normal">
                {isEdit ? "Edit Task" : "Add Task"}
              </SheetTitle>
              <SheetDescription className="text-[13px]">
                {isEdit
                  ? "Update task details, assignee, priority, or status."
                  : "Create a task to assign work and track due dates."}
              </SheetDescription>
            </div>
            <SheetClose
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="h-8 rounded-md px-2 text-xs font-normal normal-case tracking-normal text-muted-foreground"
                />
              }
            >
              Close
            </SheetClose>
          </div>
        </SheetHeader>

        <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-6">
          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor={isEdit ? `edit-title-${task?.id}` : "new-task-title"}
              className="text-xs font-medium normal-case tracking-normal text-foreground"
            >
              Title
            </Label>
            <Input
              id={isEdit ? `edit-title-${task?.id}` : "new-task-title"}
              defaultValue={task?.title ?? ""}
              placeholder="e.g. Review Q4 security checklist"
              className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor={isEdit ? `edit-desc-${task?.id}` : "new-task-desc"}
              className="text-xs font-medium normal-case tracking-normal text-foreground"
            >
              Description
            </Label>
            <Textarea
              id={isEdit ? `edit-desc-${task?.id}` : "new-task-desc"}
              rows={4}
              defaultValue={task?.description ?? ""}
              placeholder="Add context, links, or acceptance criteria..."
              className="min-h-24 rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium normal-case tracking-normal text-foreground">
              Assignee
            </Label>
            <Select
              items={ASSIGNEE_ITEMS}
              defaultValue={task?.assignee.id ?? TEAM_MEMBERS[0].id}
            >
              <SelectTrigger className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm">
                <SelectValue placeholder="Select assignee" />
              </SelectTrigger>
              <SelectContent className="rounded-lg border border-border">
                {ALL_ASSIGNEES.map((member) => (
                  <SelectItem
                    key={member.id}
                    value={member.id}
                    className="rounded-md text-sm"
                  >
                    {member.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs font-medium normal-case tracking-normal text-foreground">
                Priority
              </Label>
              <Select
                items={PRIORITY_ITEMS}
                defaultValue={task?.priority ?? "Medium"}
              >
                <SelectTrigger className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent className="rounded-lg border border-border">
                  <SelectItem value="High" className="rounded-md text-sm">
                    High
                  </SelectItem>
                  <SelectItem value="Medium" className="rounded-md text-sm">
                    Medium
                  </SelectItem>
                  <SelectItem value="Low" className="rounded-md text-sm">
                    Low
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor={isEdit ? `edit-due-${task?.id}` : "new-task-due"}
                className="text-xs font-medium normal-case tracking-normal text-foreground"
              >
                Due Date
              </Label>
              <Input
                id={isEdit ? `edit-due-${task?.id}` : "new-task-due"}
                type="date"
                defaultValue="2026-12-20"
                className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium normal-case tracking-normal text-foreground">
              Status
            </Label>
            <Select
              items={STATUS_ITEMS}
              defaultValue={task?.status ?? "To Do"}
            >
              <SelectTrigger className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="rounded-lg border border-border">
                <SelectItem value="To Do" className="rounded-md text-sm">
                  To Do
                </SelectItem>
                <SelectItem value="In Progress" className="rounded-md text-sm">
                  In Progress
                </SelectItem>
                <SelectItem value="Done" className="rounded-md text-sm">
                  Done
                </SelectItem>
                <SelectItem value="Overdue" className="rounded-md text-sm">
                  Overdue
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <SheetFooter className="flex-row items-center justify-end gap-2 border-t border-border bg-background/60 px-6 py-4">
          <SheetClose
            render={
              <Button
                type="button"
                variant="outline"
                className="h-9 rounded-lg px-4 text-sm font-medium normal-case tracking-normal"
              />
            }
          >
            Cancel
          </SheetClose>
          <SheetClose
            render={
              <Button
                type="button"
                onClick={() =>
                  toast.success(isEdit ? "Task updated" : "Task created", {
                    description: isEdit
                      ? `Saved changes to "${task?.title}".`
                      : "Your new task is ready to be connected to the API.",
                  })
                }
                className="h-9 rounded-lg px-4 text-sm font-medium normal-case tracking-normal"
              />
            }
          >
            {isEdit ? "Save Changes" : "Create Task"}
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

export function ReminderDialog({
  trigger,
  taskTitle,
}: {
  trigger: React.ReactElement;
  taskTitle: string;
}) {
  return (
    <Dialog>
      <DialogTrigger render={trigger} />
      <DialogContent
        showCloseButton={false}
        className="rounded-xl border border-border bg-card p-5 sm:max-w-xs"
      >
        <DialogHeader className="flex flex-row items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <DialogTitle className="font-sans text-sm font-semibold normal-case tracking-normal">
              Set Reminder
            </DialogTitle>
            <DialogDescription className="truncate text-xs">
              {taskTitle}
            </DialogDescription>
          </div>
          <DialogClose
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                aria-label="Close reminder"
                className="rounded-md text-muted-foreground hover:text-foreground"
              />
            }
          >
            <X className="size-4" aria-hidden="true" />
          </DialogClose>
        </DialogHeader>

        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium normal-case tracking-normal text-foreground">
              Date
            </Label>
            <Input
              type="date"
              defaultValue="2026-12-21"
              className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium normal-case tracking-normal text-foreground">
              Time
            </Label>
            <Input
              type="time"
              defaultValue="09:00"
              className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
            />
          </div>
        </div>

        <DialogFooter className="border-t border-border pt-3">
          <DialogClose
            render={
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 rounded-lg px-3 text-xs font-medium normal-case tracking-normal"
              />
            }
          >
            Cancel
          </DialogClose>
          <DialogClose
            render={
              <Button
                type="button"
                size="sm"
                onClick={() =>
                  toast.success("Reminder scheduled", {
                    description: `Reminder set for "${taskTitle}".`,
                  })
                }
                className="h-8 rounded-lg px-3 text-xs font-medium normal-case tracking-normal"
              />
            }
          >
            Save Reminder
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function DeleteConfirmDialog({
  trigger,
  title,
  description,
  confirmLabel,
  toastMessage,
}: {
  trigger: React.ReactElement;
  title: string;
  description: string;
  confirmLabel: string;
  toastMessage: string;
}) {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={trigger} />
      <AlertDialogContent className="rounded-xl border border-border bg-card p-6 sm:max-w-md">
        <AlertDialogHeader>
          <AlertDialogMedia className="size-10 rounded-full bg-destructive/10 text-destructive">
            <Trash2 className="size-5" aria-hidden="true" />
          </AlertDialogMedia>
          <AlertDialogTitle className="font-sans text-base font-semibold normal-case tracking-normal">
            {title}
          </AlertDialogTitle>
          <AlertDialogDescription className="text-[13px]">
            {description}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="border-t border-border pt-4">
          <AlertDialogCancel className="h-9 rounded-lg px-4 text-sm font-medium normal-case tracking-normal">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={() => toast.success(toastMessage)}
            className="h-9 rounded-lg bg-destructive px-4 text-sm font-medium normal-case tracking-normal text-white hover:bg-destructive/90 dark:bg-destructive dark:text-white"
          >
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

"use client";

import { BellRing, Pencil, Plus, Trash2 } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CURRENT_USER,
  MY_TASKS,
  type TaskScope,
} from "@/components/dashboard/data";
import {
  MemberAvatar,
  PriorityBadge,
  StatusBadge,
} from "@/components/dashboard/status-badges";
import {
  DeleteConfirmDialog,
  ReminderDialog,
  TaskSheet,
} from "@/components/dashboard/task-actions";

const MY_TASK_TABS: { value: "all" | TaskScope; label: string }[] = [
  { value: "all", label: "All" },
  { value: "assigned", label: "Assigned to Me" },
  { value: "created", label: "Created by Me" },
];

export default function MyTasksPage() {
  return (
    <Tabs defaultValue="all" className="gap-4">
      {/* Toolbar */}
      <section
        aria-label="Task views and actions"
        className="flex flex-wrap items-center justify-between gap-4"
      >
        <TabsList className="h-9 rounded-lg border border-border bg-muted/60 p-1">
          {MY_TASK_TABS.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="rounded-md px-3.5 text-xs font-medium normal-case tracking-normal data-active:bg-card data-active:shadow-xs"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TaskSheet
          trigger={
            <Button className="h-9 gap-2 rounded-lg px-4 text-sm font-medium normal-case tracking-normal shadow-xs">
              <Plus className="size-4" aria-hidden="true" />
              Add Task
            </Button>
          }
        />
      </section>

      {/* Tasks Table */}
      {MY_TASK_TABS.map((tab) => {
        const rows =
          tab.value === "all"
            ? MY_TASKS
            : MY_TASKS.filter((task) => task.taskScope === tab.value);

        return (
          <TabsContent key={tab.value} value={tab.value}>
            <Card className="rounded-xl border border-border bg-card py-0 shadow-none ring-0">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="h-11 w-16 px-4 text-xs font-medium normal-case tracking-normal">
                      No.
                    </TableHead>
                    <TableHead className="h-11 px-4 text-xs font-medium normal-case tracking-normal">
                      Title
                    </TableHead>
                    <TableHead className="h-11 max-w-xs px-4 text-xs font-medium normal-case tracking-normal">
                      Description
                    </TableHead>
                    <TableHead className="h-11 w-44 px-4 text-xs font-medium normal-case tracking-normal">
                      Assigned By
                    </TableHead>
                    <TableHead className="h-11 w-28 px-4 text-xs font-medium normal-case tracking-normal">
                      Priority
                    </TableHead>
                    <TableHead className="h-11 w-32 px-4 text-xs font-medium normal-case tracking-normal">
                      Due Date
                    </TableHead>
                    <TableHead className="h-11 w-32 px-4 text-xs font-medium normal-case tracking-normal">
                      Status
                    </TableHead>
                    <TableHead className="h-11 w-32 px-4 text-right text-xs font-medium normal-case tracking-normal">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((task) => {
                    const isMe = task.assignedBy.id === CURRENT_USER.id;
                    return (
                      <TableRow key={task.id}>
                        <TableCell className="px-4 py-3.5 font-mono text-xs text-muted-foreground tabular-nums">
                          {task.no}
                        </TableCell>
                        <TableCell className="px-4 py-3.5 font-medium text-foreground">
                          {task.title}
                        </TableCell>
                        <TableCell className="px-4 py-3.5">
                          <p className="max-w-[220px] truncate text-[13px] text-muted-foreground">
                            {task.description}
                          </p>
                        </TableCell>
                        <TableCell className="px-4 py-3.5">
                          <div className="flex items-center gap-2">
                            <MemberAvatar member={task.assignedBy} size="sm" />
                            <span
                              className={cn(
                                "truncate text-[13px]",
                                isMe
                                  ? "text-muted-foreground"
                                  : "text-foreground"
                              )}
                            >
                              {isMe
                                ? `${task.assignedBy.name} (Me)`
                                : task.assignedBy.name}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="px-4 py-3.5">
                          <PriorityBadge priority={task.priority} />
                        </TableCell>
                        <TableCell
                          className={cn(
                            "px-4 py-3.5 text-[13px] tabular-nums",
                            task.status === "Overdue"
                              ? "text-red-700 dark:text-red-400"
                              : task.status === "Done"
                                ? "text-muted-foreground"
                                : "text-foreground"
                          )}
                        >
                          {task.dueDate}
                        </TableCell>
                        <TableCell className="px-4 py-3.5">
                          <StatusBadge status={task.status} />
                        </TableCell>
                        <TableCell className="px-4 py-3.5 text-right">
                          <div className="inline-flex items-center gap-1">
                            <TaskSheet
                              task={task}
                              trigger={
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon-xs"
                                  aria-label={`Edit ${task.title}`}
                                  className="rounded-md text-muted-foreground hover:text-foreground"
                                >
                                  <Pencil className="size-4" aria-hidden="true" />
                                </Button>
                              }
                            />
                            <ReminderDialog
                              taskTitle={task.title}
                              trigger={
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon-xs"
                                  aria-label={`Set reminder for ${task.title}`}
                                  className="rounded-md text-muted-foreground hover:bg-primary/10 hover:text-primary"
                                >
                                  <BellRing
                                    className="size-4"
                                    aria-hidden="true"
                                  />
                                </Button>
                              }
                            />
                            <DeleteConfirmDialog
                              title="Delete task?"
                              description={`Are you sure you want to delete "${task.title}"? This action cannot be undone.`}
                              confirmLabel="Delete Task"
                              toastMessage={`Deleted "${task.title}"`}
                              trigger={
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon-xs"
                                  aria-label={`Delete ${task.title}`}
                                  className="rounded-md text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                                >
                                  <Trash2 className="size-4" aria-hidden="true" />
                                </Button>
                              }
                            />
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>
        );
      })}
    </Tabs>
  );
}

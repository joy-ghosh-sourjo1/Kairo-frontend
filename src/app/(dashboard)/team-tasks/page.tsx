"use client";

import * as React from "react";
import {
  BellRing,
  ChevronDown,
  ChevronRight,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TEAM_MEMBERS, TEAM_TASKS } from "@/components/dashboard/data";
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

const FILTERS = [
  {
    label: "Filter by Assignee",
    defaultValue: "all",
    options: [
      { value: "all", label: "Assignee: All" },
      ...TEAM_MEMBERS.map((m) => ({ value: m.id, label: m.name })),
    ],
  },
  {
    label: "Filter by Priority",
    defaultValue: "all",
    options: [
      { value: "all", label: "Priority: All" },
      { value: "high", label: "High" },
      { value: "medium", label: "Medium" },
      { value: "low", label: "Low" },
    ],
  },
  {
    label: "Filter by Status",
    defaultValue: "all",
    options: [
      { value: "all", label: "Status: All" },
      { value: "todo", label: "To Do" },
      { value: "in-progress", label: "In Progress" },
      { value: "done", label: "Done" },
      { value: "overdue", label: "Overdue" },
    ],
  },
  {
    label: "Filter by Due Date",
    defaultValue: "all",
    options: [
      { value: "all", label: "Due Date: Any" },
      { value: "today", label: "Today" },
      { value: "week", label: "This Week" },
      { value: "overdue", label: "Overdue" },
    ],
  },
];

export default function TeamTasksPage() {
  const [expandedId, setExpandedId] = React.useState<string | null>(
    TEAM_TASKS[0]?.id ?? null
  );

  function toggleRow(id: string) {
    setExpandedId((current) => (current === id ? null : id));
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Filter & Primary Action Toolbar */}
      <section
        aria-label="Task filters and actions"
        className="flex flex-wrap items-center justify-between gap-4"
      >
        <div className="flex flex-wrap items-center gap-2">
          {FILTERS.map((filter) => (
            <Select
              key={filter.label}
              items={filter.options}
              defaultValue={filter.defaultValue}
            >
              <SelectTrigger
                aria-label={filter.label}
                className="h-9 min-w-36 rounded-lg border border-input bg-card px-3 text-[13px]"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-lg border border-border">
                {filter.options.map((opt) => (
                  <SelectItem
                    key={opt.value}
                    value={opt.value}
                    className="rounded-md text-sm"
                  >
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ))}
        </div>

        <TaskSheet
          trigger={
            <Button className="h-9 gap-2 rounded-lg px-4 text-sm font-medium normal-case tracking-normal shadow-xs">
              <Plus className="size-4" aria-hidden="true" />
              Add Task
            </Button>
          }
        />
      </section>

      {/* Expandable Team Tasks Table */}
      <Card className="rounded-xl border border-border bg-card py-0 shadow-none ring-0">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow className="hover:bg-transparent">
              <TableHead className="h-11 w-20 px-4 text-xs font-medium normal-case tracking-normal">
                No.
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-medium normal-case tracking-normal">
                Title
              </TableHead>
              <TableHead className="h-11 max-w-xs px-4 text-xs font-medium normal-case tracking-normal">
                Description
              </TableHead>
              <TableHead className="h-11 w-36 px-4 text-xs font-medium normal-case tracking-normal">
                Created At
              </TableHead>
              <TableHead className="h-11 w-36 px-4 text-xs font-medium normal-case tracking-normal">
                Due Date
              </TableHead>
              <TableHead className="h-11 w-32 px-4 text-right text-xs font-medium normal-case tracking-normal">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {TEAM_TASKS.map((task) => {
              const isExpanded = expandedId === task.id;
              return (
                <React.Fragment key={task.id}>
                  <TableRow
                    aria-expanded={isExpanded}
                    onClick={() => toggleRow(task.id)}
                    className={cn(
                      "cursor-pointer",
                      isExpanded && "bg-muted/40"
                    )}
                  >
                    <TableCell className="px-4 py-3.5 font-mono text-xs text-muted-foreground tabular-nums">
                      <div className="flex items-center gap-1.5">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-xs"
                          aria-label={
                            isExpanded
                              ? `Collapse ${task.title}`
                              : `Expand ${task.title}`
                          }
                          aria-expanded={isExpanded}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleRow(task.id);
                          }}
                          className="size-6 rounded-md text-muted-foreground hover:text-foreground"
                        >
                          {isExpanded ? (
                            <ChevronDown
                              className="size-4"
                              aria-hidden="true"
                            />
                          ) : (
                            <ChevronRight
                              className="size-4"
                              aria-hidden="true"
                            />
                          )}
                        </Button>
                        <span>{task.no}</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-4 py-3.5 font-medium text-foreground">
                      {task.title}
                    </TableCell>
                    <TableCell className="px-4 py-3.5">
                      <p className="max-w-[220px] truncate text-[13px] text-muted-foreground">
                        {task.description}
                      </p>
                    </TableCell>
                    <TableCell className="px-4 py-3.5 text-[13px] text-muted-foreground tabular-nums">
                      {task.createdAt}
                    </TableCell>
                    <TableCell
                      className={cn(
                        "px-4 py-3.5 text-[13px] tabular-nums",
                        task.status === "Overdue"
                          ? "text-red-700 dark:text-red-400"
                          : "text-foreground"
                      )}
                    >
                      {task.dueDate}
                    </TableCell>
                    <TableCell
                      className="px-4 py-3.5 text-right"
                      onClick={(e) => e.stopPropagation()}
                    >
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
                              <BellRing className="size-4" aria-hidden="true" />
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

                  {/* Expanded Row Details: Assignee, Priority, Status */}
                  {isExpanded && (
                    <TableRow className="bg-muted/30 hover:bg-muted/30">
                      <TableCell colSpan={6} className="px-6 py-4">
                        <div className="flex flex-wrap items-center justify-between gap-6 pl-6">
                          <div className="flex flex-wrap items-center gap-8">
                            <div className="flex flex-col gap-1.5">
                              <span className="text-xs font-medium text-muted-foreground">
                                Assignee
                              </span>
                              <div className="flex items-center gap-2">
                                <MemberAvatar
                                  member={task.assignee}
                                  size="sm"
                                />
                                <span className="text-sm font-medium text-foreground">
                                  {task.assignee.name}
                                </span>
                              </div>
                            </div>

                            <div className="flex flex-col gap-1.5">
                              <span className="text-xs font-medium text-muted-foreground">
                                Priority
                              </span>
                              <PriorityBadge priority={task.priority} />
                            </div>

                            <div className="flex flex-col gap-1.5">
                              <span className="text-xs font-medium text-muted-foreground">
                                Status
                              </span>
                              <StatusBadge status={task.status} />
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <TaskSheet
                              task={task}
                              trigger={
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  className="h-8 gap-1.5 rounded-lg bg-card px-3 text-xs font-medium normal-case tracking-normal"
                                >
                                  <Pencil
                                    className="size-3.5"
                                    aria-hidden="true"
                                  />
                                  Edit
                                </Button>
                              }
                            />
                            <ReminderDialog
                              taskTitle={task.title}
                              trigger={
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  className="h-8 gap-1.5 rounded-lg bg-card px-3 text-xs font-medium normal-case tracking-normal"
                                >
                                  <BellRing
                                    className="size-3.5"
                                    aria-hidden="true"
                                  />
                                  Set Reminder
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
                                  variant="outline"
                                  size="sm"
                                  className="h-8 gap-1.5 rounded-lg bg-card px-3 text-xs font-medium normal-case tracking-normal text-destructive hover:bg-destructive/10 hover:text-destructive"
                                >
                                  <Trash2
                                    className="size-3.5"
                                    aria-hidden="true"
                                  />
                                  Delete
                                </Button>
                              }
                            />
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </React.Fragment>
              );
            })}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

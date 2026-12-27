"use client";

import * as React from "react";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ListChecks,
  Loader2,
  Pencil,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { cn } from "cn";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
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
import type {
  ApiMyTask,
  ApiTeamTask,
  TeamTaskPriority,
  TeamTaskStatus,
} from "@/lib/api/dashboardApi";
import { DeleteTaskDialog, EditTask, EditTaskDialog } from "./edit-task";

export type SharedTaskItem = ApiTeamTask | ApiMyTask;

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "TM";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getPersonInfo(
  task: SharedTaskItem,
  mode: "team" | "my",
  currentUserId?: string
) {
  const photo = task.photo_url || task.photo || null;
  if (mode === "my" && "assigner_id" in task) {
    const isSelf = Boolean(currentUserId && task.assigner_id === currentUserId);
    const name = isSelf ? "Self" : task.assigner_name || "—";
    return { name, photo, isSelf };
  }
  const name =
    "assignee_name" in task && task.assignee_name ? task.assignee_name : "—";
  return { name, photo, isSelf: false };
}

const PRIORITY_STYLES: Record<
  TeamTaskPriority,
  { label: string; pill: string; dot: string }
> = {
  high: {
    label: "High",
    pill: "bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300",
    dot: "bg-red-600 dark:bg-red-400",
  },
  medium: {
    label: "Medium",
    pill: "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
    dot: "bg-amber-600 dark:bg-amber-400",
  },
  low: {
    label: "Low",
    pill: "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300",
    dot: "bg-blue-600 dark:bg-blue-400",
  },
};

const STATUS_STYLES: Record<TeamTaskStatus, { label: string; pill: string }> = {
  pending: {
    label: "Pending",
    pill: "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
  },
  completed: {
    label: "Completed",
    pill: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
  },
  cancelled: {
    label: "Cancelled",
    pill: "bg-muted text-muted-foreground",
  },
};

function formatDate(dateString?: string | null) {
  if (!dateString) return "—";
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function isPastDue(dateString?: string | null, status?: TeamTaskStatus) {
  if (!dateString || status !== "pending") return false;
  const today = new Date().toISOString().slice(0, 10);
  return dateString.slice(0, 10) < today;
}

export function TaskPriorityBadge({
  priority,
}: {
  priority: TeamTaskPriority;
}) {
  const style = PRIORITY_STYLES[priority] ?? PRIORITY_STYLES.medium;
  return (
    <Badge
      className={cn(
        "rounded-full px-2.5 py-0.5 text-xs font-medium normal-case tracking-normal",
        style.pill
      )}
    >
      <span className={cn("size-1.5 rounded-full", style.dot)} />
      {style.label}
    </Badge>
  );
}

export function TaskStatusBadge({
  status,
  overdue,
}: {
  status: TeamTaskStatus;
  overdue?: boolean;
}) {
  if (overdue) {
    return (
      <Badge className="rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-medium normal-case tracking-normal text-red-700 dark:bg-red-950/60 dark:text-red-300">
        Overdue
      </Badge>
    );
  }
  const style = STATUS_STYLES[status] ?? STATUS_STYLES.pending;
  return (
    <Badge
      className={cn(
        "rounded-full px-2.5 py-0.5 text-xs font-medium normal-case tracking-normal",
        style.pill
      )}
    >
      {style.label}
    </Badge>
  );
}

function MyTaskExpandedActions({
  task,
  isSelfAssigner,
}: {
  task: SharedTaskItem;
  isSelfAssigner: boolean;
}) {
  const [editOpen, setEditOpen] = React.useState(false);
  const [deleteOpen, setDeleteOpen] = React.useState(false);
  const hasStatusButton =
    task.status === "pending" || task.status === "completed";

  if (!hasStatusButton && !isSelfAssigner) {
    return null;
  }

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        {task.status === "pending" ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled
            title="Status update API not available yet"
            className="h-8 gap-1.5 rounded-lg bg-card px-3 text-xs font-medium normal-case tracking-normal"
          >
            <CheckCircle2 className="size-3.5" aria-hidden="true" />
            Mark as Complete
          </Button>
        ) : task.status === "completed" ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled
            title="Status update API not available yet"
            className="h-8 gap-1.5 rounded-lg bg-card px-3 text-xs font-medium normal-case tracking-normal"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Mark as Pending
          </Button>
        ) : null}

        {isSelfAssigner ? (
          <>
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              onClick={() => setEditOpen(true)}
              aria-label={`Edit ${task.title}`}
              title="Edit task"
              className="h-8 w-8 rounded-lg bg-card text-muted-foreground hover:text-foreground"
            >
              <Pencil className="size-3.5" aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              onClick={() => setDeleteOpen(true)}
              aria-label={`Delete ${task.title}`}
              title="Delete task"
              className="h-8 w-8 rounded-lg bg-card text-destructive hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="size-3.5" aria-hidden="true" />
            </Button>
          </>
        ) : null}
      </div>

      {isSelfAssigner ? (
        <>
          <EditTaskDialog
            task={task}
            open={editOpen}
            onOpenChange={setEditOpen}
          />
          <DeleteTaskDialog
            task={task}
            open={deleteOpen}
            onOpenChange={setDeleteOpen}
          />
        </>
      ) : null}
    </>
  );
}

interface TaskTableProps {
  tasks?: SharedTaskItem[];
  mode?: "team" | "my";
  currentUserId?: string;
  loading: boolean;
  error?: string | null;
  onRetry?: () => void;
  emptyMessage?: string;
}

export function TaskTable({
  tasks = [],
  mode = "team",
  currentUserId,
  loading,
  error = null,
  onRetry,
  emptyMessage = "No tasks yet",
}: TaskTableProps) {
  const [expandedId, setExpandedId] = React.useState<string | null>(null);

  function toggleRow(id: string) {
    setExpandedId((current) => (current === id ? null : id));
  }

  const personColumnHeader = mode === "my" ? "Assigned By" : "Assignee";

  return (
    <Card className="overflow-hidden rounded-xl border border-border bg-card py-0 shadow-none ring-0">
      {/* Desktop Expandable Table */}
      <div className="hidden overflow-x-auto lg:block">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow className="border-b border-border hover:bg-transparent">
              <TableHead className="h-11 w-22 px-4 text-xs font-medium normal-case tracking-normal text-muted-foreground">
                No.
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-medium normal-case tracking-normal text-muted-foreground">
                Title
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-medium normal-case tracking-normal text-muted-foreground">
                Description
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-medium normal-case tracking-normal text-muted-foreground">
                {personColumnHeader}
              </TableHead>
              <TableHead className="h-11 w-32 px-4 text-xs font-medium normal-case tracking-normal text-muted-foreground">
                Created At
              </TableHead>
              <TableHead className="h-11 w-32 px-4 text-xs font-medium normal-case tracking-normal text-muted-foreground">
                Due Date
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} className="h-36 px-4 text-center">
                  <div className="flex flex-col items-center justify-center gap-2 text-sm text-muted-foreground">
                    <Loader2 className="size-5 animate-spin" />
                    <span>Loading tasks...</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : error ? (
              <TableRow>
                <TableCell colSpan={6} className="h-40 px-4 text-center">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <AlertCircle className="size-6 text-destructive/80" />
                    <p className="text-sm font-medium text-foreground">
                      {error}
                    </p>
                    {onRetry ? (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={onRetry}
                        className="mt-1 h-8 rounded-lg px-3 text-xs"
                      >
                        Try Again
                      </Button>
                    ) : null}
                  </div>
                </TableCell>
              </TableRow>
            ) : tasks.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-40 px-4 text-center">
                  <div className="flex flex-col items-center justify-center gap-1.5">
                    <ListChecks className="size-6 text-muted-foreground/60" />
                    <p className="text-sm font-medium text-foreground">
                      {emptyMessage}
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              tasks.map((task, index) => {
                const isExpanded = expandedId === task.assignment_id;
                const overdue = isPastDue(task.due_date, task.status);
                const person = getPersonInfo(task, mode, currentUserId);
                return (
                  <React.Fragment key={task.assignment_id}>
                    <TableRow
                      aria-expanded={isExpanded}
                      onClick={() => toggleRow(task.assignment_id)}
                      className={cn(
                        "cursor-pointer transition-colors hover:bg-muted/40",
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
                              toggleRow(task.assignment_id);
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
                          <span>{String(index + 1).padStart(2, "0")}</span>
                        </div>
                      </TableCell>

                      {/* Highlighted Title */}
                      <TableCell className="px-4 py-3.5">
                        <span className="text-sm font-semibold text-foreground">
                          {task.title}
                        </span>
                      </TableCell>

                      {/* Highlighted Description */}
                      <TableCell className="px-4 py-3.5">
                        <p className="max-w-xs truncate text-[13px] font-medium text-foreground/80">
                          {task.description || "—"}
                        </p>
                      </TableCell>

                      {/* Assignee / Assigned By */}
                      <TableCell className="px-4 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <Avatar className="size-7 shrink-0 after:border-0">
                            {person.photo ? (
                              <AvatarImage src={person.photo} alt={person.name} />
                            ) : null}
                            <AvatarFallback className="bg-primary/10 text-[11px] font-medium text-primary">
                              {getInitials(person.name)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="truncate text-[13px] font-medium text-foreground">
                            {person.name}
                          </span>
                        </div>
                      </TableCell>

                      <TableCell className="px-4 py-3.5 text-[13px] text-muted-foreground tabular-nums">
                        {formatDate(task.created_at)}
                      </TableCell>

                      <TableCell
                        className={cn(
                          "px-4 py-3.5 text-[13px] tabular-nums",
                          overdue
                            ? "font-medium text-red-700 dark:text-red-400"
                            : "text-foreground"
                        )}
                      >
                        {formatDate(task.due_date)}
                      </TableCell>
                    </TableRow>

                    {/* Expanded Row Details */}
                    {isExpanded ? (
                      <TableRow className="bg-muted/30 hover:bg-muted/30">
                        <TableCell colSpan={6} className="px-6 py-4">
                          <div className="flex flex-col gap-4 pl-6">
                            {task.description ? (
                              <div className="flex flex-col gap-1">
                                <span className="text-xs font-medium text-muted-foreground">
                                  Description
                                </span>
                                <p className="text-[13px] leading-relaxed text-foreground">
                                  {task.description}
                                </p>
                              </div>
                            ) : null}

                            <div className="flex flex-wrap items-center justify-between gap-6">
                              <div className="flex flex-wrap items-center gap-8">
                                <div className="flex flex-col gap-1.5">
                                  <span className="text-xs font-medium text-muted-foreground">
                                    Priority
                                  </span>
                                  <TaskPriorityBadge priority={task.priority} />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                  <span className="text-xs font-medium text-muted-foreground">
                                    Status
                                  </span>
                                  <TaskStatusBadge
                                    status={task.status}
                                    overdue={overdue}
                                  />
                                </div>
                              </div>

                              {mode === "team" ? (
                                <EditTask
                                  task={task as ApiTeamTask}
                                  variant="buttons"
                                />
                              ) : (
                                <MyTaskExpandedActions
                                  task={task}
                                  isSelfAssigner={person.isSelf}
                                />
                              )}
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : null}
                  </React.Fragment>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Mobile & Tablet Expandable Card List */}
      <div className="divide-y divide-border lg:hidden">
        {loading ? (
          <div className="flex flex-col items-center justify-center gap-2 px-4 py-12 text-center text-sm text-muted-foreground">
            <Loader2 className="size-5 animate-spin" />
            <span>Loading tasks...</span>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center gap-2 px-4 py-12 text-center">
            <AlertCircle className="size-6 text-destructive/80" />
            <p className="text-sm font-medium text-foreground">{error}</p>
            {onRetry ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onRetry}
                className="mt-1 h-8 rounded-lg px-3 text-xs"
              >
                Try Again
              </Button>
            ) : null}
          </div>
        ) : tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-1.5 px-4 py-12 text-center">
            <ListChecks className="size-6 text-muted-foreground/60" />
            <p className="text-sm font-medium text-foreground">
              {emptyMessage}
            </p>
          </div>
        ) : (
          tasks.map((task, index) => {
            const isExpanded = expandedId === task.assignment_id;
            const overdue = isPastDue(task.due_date, task.status);
            const person = getPersonInfo(task, mode, currentUserId);
            return (
              <div key={task.assignment_id} className="flex flex-col">
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => toggleRow(task.assignment_id)}
                  className={cn(
                    "flex w-full items-start justify-between gap-3 p-4 text-left transition-colors",
                    isExpanded && "bg-muted/40"
                  )}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-muted-foreground tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="truncate text-sm font-semibold text-foreground">
                        {task.title}
                      </span>
                    </div>
                    {task.description ? (
                      <p className="mt-1 line-clamp-2 text-[13px] font-medium text-foreground/80">
                        {task.description}
                      </p>
                    ) : null}

                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Avatar className="size-6 shrink-0 after:border-0">
                          {person.photo ? (
                            <AvatarImage src={person.photo} alt={person.name} />
                          ) : null}
                          <AvatarFallback className="bg-primary/10 text-[10px] font-medium text-primary">
                            {getInitials(person.name)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium text-foreground">
                          {person.name}
                        </span>
                      </div>

                      <span
                        className={cn(
                          "inline-flex items-center gap-1 tabular-nums",
                          overdue &&
                            "font-medium text-red-700 dark:text-red-400"
                        )}
                      >
                        <Calendar className="size-3.5" />
                        Due {formatDate(task.due_date)}
                      </span>
                    </div>
                  </div>
                  <span className="mt-0.5 text-muted-foreground">
                    {isExpanded ? (
                      <ChevronDown className="size-4" aria-hidden="true" />
                    ) : (
                      <ChevronRight className="size-4" aria-hidden="true" />
                    )}
                  </span>
                </button>

                {isExpanded ? (
                  <div className="flex flex-col gap-3 border-t border-border bg-muted/30 px-4 py-3">
                    {task.description ? (
                      <p className="text-[13px] leading-relaxed text-foreground">
                        {task.description}
                      </p>
                    ) : null}

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <TaskPriorityBadge priority={task.priority} />
                        <TaskStatusBadge
                          status={task.status}
                          overdue={overdue}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground tabular-nums">
                        Created {formatDate(task.created_at)}
                      </span>
                    </div>

                    {mode === "team" ? (
                      <EditTask
                        task={task as ApiTeamTask}
                        variant="buttons"
                      />
                    ) : (
                      <MyTaskExpandedActions
                        task={task}
                        isSelfAssigner={person.isSelf}
                      />
                    )}
                  </div>
                ) : null}
              </div>
            );
          })
        )}
      </div>
    </Card>
  );
}

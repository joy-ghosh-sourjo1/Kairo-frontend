"use client";

import {
  AlertCircle,
  AlertTriangle,
  BellRing,
  Check,
  CheckCircle2,
  Clock,
  Layers,
  Plus,
  Timer,
  UserPlus,
} from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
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
  DEPARTMENT_GROUPS,
  HOME_STATS,
  PROGRESS_BREAKDOWN,
  RECENT_ACTIVITY,
  REMINDERS,
  TEAM_TASKS,
  type ActivityItem,
  type DueScope,
} from "@/components/dashboard/data";
import {
  MemberAvatar,
  PriorityBadge,
  StatusBadge,
} from "@/components/dashboard/status-badges";
import { ReminderDialog, TaskSheet } from "@/components/dashboard/task-actions";
import { useAuth } from "@/lib/auth/authProvider";
import { useState } from "react";

const STAT_META = {
  default: {
    icon: Layers,
    cardClass: "border-border",
    labelClass: "text-muted-foreground",
    valueClass: "text-foreground",
    noteClass: "text-emerald-700 dark:text-emerald-400",
    iconClass: "bg-muted text-muted-foreground",
  },
  primary: {
    icon: Timer,
    cardClass: "border-border",
    labelClass: "text-muted-foreground",
    valueClass: "text-foreground",
    noteClass: "text-muted-foreground",
    iconClass: "bg-primary/10 text-primary",
  },
  success: {
    icon: CheckCircle2,
    cardClass: "border-border",
    labelClass: "text-muted-foreground",
    valueClass: "text-foreground",
    noteClass: "text-emerald-700 dark:text-emerald-400",
    iconClass:
      "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
  },
  danger: {
    icon: AlertCircle,
    cardClass: "border-red-200 dark:border-red-900/60",
    labelClass: "text-red-700 dark:text-red-400",
    valueClass: "text-red-700 dark:text-red-400",
    noteClass: "text-red-700 dark:text-red-400",
    iconClass: "bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300",
  },
};

const ACTIVITY_META: Record<
  ActivityItem["type"],
  { icon: typeof Check; className: string }
> = {
  done: {
    icon: Check,
    className:
      "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
  },
  assigned: {
    icon: UserPlus,
    className: "bg-primary/10 text-primary",
  },
  reminder: {
    icon: BellRing,
    className:
      "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
  },
  overdue: {
    icon: AlertTriangle,
    className: "bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300",
  },
};

const DUE_TABS: { value: DueScope; label: string }[] = [
  { value: "today", label: "Today" },
  { value: "week", label: "This Week" },
  { value: "overdue", label: "Overdue" },
];

export default function HomePage() {
  const { user } = useAuth()
  const firstName = user?.name?.split(" ")[0] || "user";
  const greeting = () => {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 12) {
      return "Good morning";
    } else if (hour >= 12 && hour < 17) {
      return "Good afternoon";
    } else if (hour >= 17 && hour < 21) {
      return "Good evening";
    } else {
      return "Good night";
    }
  }
  const formattedDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground md:text-[28px] md:leading-9">
            {greeting()}, {firstName}
          </h1>
          <p className="text-[13px] text-muted-foreground">
            {formattedDate} · 4 tasks due today
          </p>
        </div>

        <TaskSheet
          trigger={
            <Button className="h-9 w-full gap-2 rounded-lg px-4 text-sm font-medium normal-case tracking-normal shadow-xs sm:w-auto">
              <Plus className="size-4" aria-hidden="true" />
              Add Task
            </Button>
          }
        />
      </section>

      {/* Section 1: Stat Cards */}
      <section
        aria-label="Task summary metrics"
        className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4 lg:grid-cols-4"
      >
        {HOME_STATS.map((stat) => {
          const meta = STAT_META[stat.tone];
          const Icon = meta.icon;
          return (
            <Card
              key={stat.label}
              className={cn(
                "rounded-xl border bg-card py-4 shadow-none ring-0 transition-colors hover:border-primary/40 [--card-spacing:--spacing(4)]",
                meta.cardClass
              )}
            >
              <CardContent className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className={cn("text-xs font-medium", meta.labelClass)}>
                    {stat.label}
                  </span>
                  <span
                    className={cn(
                      "flex size-8 items-center justify-center rounded-md",
                      meta.iconClass
                    )}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span
                    className={cn(
                      "text-2xl font-semibold tracking-tight tabular-nums md:text-[28px]",
                      meta.valueClass
                    )}
                  >
                    {stat.value}
                  </span>
                  <span className={cn("text-xs font-medium", meta.noteClass)}>
                    {stat.note}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>

      {/* Section 2: Due Soon + Task Progress / Reminders */}
      <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        {/* Due Soon Table */}
        <Card className="overflow-hidden rounded-xl border border-border bg-card py-0 shadow-none ring-0 lg:col-span-2">
          <Tabs defaultValue="today" className="gap-0">
            <CardHeader className="flex flex-col gap-3 border-b border-border px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle className="font-sans text-base font-semibold normal-case tracking-normal">
                Due Soon
              </CardTitle>
              <TabsList className="grid h-9 w-full grid-cols-3 rounded-lg border border-border bg-muted/60 p-1 sm:inline-flex sm:w-auto">
                {DUE_TABS.map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="rounded-md px-2.5 text-xs font-medium normal-case tracking-normal data-active:bg-card data-active:shadow-xs sm:px-3"
                  >
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </CardHeader>

            {DUE_TABS.map((tab) => {
              const rows = TEAM_TASKS.filter((t) => t.dueScope === tab.value);
              return (
                <TabsContent key={tab.value} value={tab.value}>
                  {/* Desktop / Tablet Table */}
                  <div className="hidden overflow-x-auto sm:block">
                    <Table>
                      <TableHeader className="bg-muted/50">
                        <TableRow className="hover:bg-transparent">
                          <TableHead className="h-10 px-3 text-xs font-medium normal-case tracking-normal">
                            Title
                          </TableHead>
                          <TableHead className="h-10 px-3 text-xs font-medium normal-case tracking-normal">
                            Assignee
                          </TableHead>
                          <TableHead className="h-10 px-3 text-xs font-medium normal-case tracking-normal">
                            Priority
                          </TableHead>
                          <TableHead className="h-10 px-3 text-xs font-medium normal-case tracking-normal">
                            Due Date
                          </TableHead>
                          <TableHead className="h-10 px-3 text-xs font-medium normal-case tracking-normal">
                            Status
                          </TableHead>
                          <TableHead className="h-10 px-3 text-right text-xs font-medium normal-case tracking-normal">
                            Remind
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {rows.map((task) => (
                          <TableRow key={task.id}>
                            <TableCell className="px-3 py-2.5 font-medium text-foreground">
                              <p className="max-w-[180px] truncate">{task.title}</p>
                            </TableCell>
                            <TableCell className="px-3 py-2.5">
                              <div className="flex items-center gap-2">
                                <MemberAvatar member={task.assignee} size="sm" />
                                <span className="truncate text-[13px] text-foreground">
                                  {task.assignee.name}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell className="px-3 py-2.5">
                              <PriorityBadge priority={task.priority} />
                            </TableCell>
                            <TableCell
                              className={cn(
                                "px-3 py-2.5 text-[13px] tabular-nums",
                                task.status === "Overdue"
                                  ? "text-red-700 dark:text-red-400"
                                  : "text-foreground"
                              )}
                            >
                              {task.dueShort}
                            </TableCell>
                            <TableCell className="px-3 py-2.5">
                              <StatusBadge status={task.status} />
                            </TableCell>
                            <TableCell className="px-3 py-2.5 text-right">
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
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  {/* Mobile Card List */}
                  <div className="divide-y divide-border sm:hidden">
                    {rows.map((task) => (
                      <div
                        key={task.id}
                        className="flex flex-col gap-2.5 p-4"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-foreground">
                              {task.title}
                            </p>
                            <div className="mt-1 flex items-center gap-2">
                              <MemberAvatar member={task.assignee} size="sm" />
                              <span className="truncate text-xs text-muted-foreground">
                                {task.assignee.name}
                              </span>
                            </div>
                          </div>
                          <ReminderDialog
                            taskTitle={task.title}
                            trigger={
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-xs"
                                aria-label={`Set reminder for ${task.title}`}
                                className="shrink-0 rounded-md text-muted-foreground hover:bg-primary/10 hover:text-primary"
                              >
                                <BellRing className="size-4" aria-hidden="true" />
                              </Button>
                            }
                          />
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <PriorityBadge priority={task.priority} />
                            <StatusBadge status={task.status} />
                          </div>
                          <span
                            className={cn(
                              "text-xs tabular-nums",
                              task.status === "Overdue"
                                ? "font-medium text-red-700 dark:text-red-400"
                                : "text-muted-foreground"
                            )}
                          >
                            Due {task.dueShort}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              );
            })}
          </Tabs>
        </Card>

        {/* Right Column: Progress Donut + Reminders */}
        <div className="flex flex-col gap-6">
          <Card className="rounded-xl border border-border bg-card py-4 shadow-none ring-0 [--card-spacing:--spacing(4)]">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="font-sans text-base font-semibold normal-case tracking-normal">
                Task Progress
              </CardTitle>
              <span className="text-xs font-medium text-muted-foreground tabular-nums">
                56% done
              </span>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-5 min-[400px]:flex-row sm:gap-6">
              <div className="relative flex size-28 shrink-0 items-center justify-center">
                <svg
                  viewBox="0 0 100 100"
                  className="size-28 -rotate-90"
                  aria-label="Task progress donut chart"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    className="stroke-muted"
                    strokeWidth="10"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    className="stroke-emerald-600 dark:stroke-emerald-500"
                    strokeWidth="10"
                    strokeDasharray="141 251.3"
                    strokeDashoffset="0"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    className="stroke-primary"
                    strokeWidth="10"
                    strokeDasharray="83 251.3"
                    strokeDashoffset="-141"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    className="stroke-muted-foreground/50"
                    strokeWidth="10"
                    strokeDasharray="27.3 251.3"
                    strokeDashoffset="-224"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-semibold tabular-nums">48</span>
                  <span className="text-xs text-muted-foreground">Tasks</span>
                </div>
              </div>

              <div className="flex w-full flex-1 flex-col gap-2.5">
                {PROGRESS_BREAKDOWN.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={cn("size-2.5 rounded-full", item.dotClass)}
                      />
                      <span className="text-[13px] text-foreground">
                        {item.label}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-muted-foreground tabular-nums">
                      {item.count}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* <Card className="rounded-xl border border-border bg-card py-4 shadow-none ring-0 [--card-spacing:--spacing(4)]">
            <CardHeader className="flex flex-row items-center justify-between border-b border-border pb-3">
              <CardTitle className="font-sans text-base font-semibold normal-case tracking-normal">
                Reminders
              </CardTitle>
              <span className="text-xs font-medium text-muted-foreground tabular-nums">
                {REMINDERS.length} upcoming
              </span>
            </CardHeader>
            <CardContent className="flex flex-col divide-y divide-border pt-1">
              {REMINDERS.map((reminder) => {
                const Icon = reminder.urgent ? BellRing : Clock;
                return (
                  <div
                    key={reminder.id}
                    className="flex items-start gap-2.5 py-2.5 first:pt-2 last:pb-0"
                  >
                    <Icon
                      className={cn(
                        "mt-0.5 size-4 shrink-0",
                        reminder.urgent
                          ? "text-primary"
                          : "text-muted-foreground"
                      )}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-foreground">
                        {reminder.title}
                      </p>
                      <p className="text-[13px] text-muted-foreground tabular-nums">
                        {reminder.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card> */}
        </div>
      </section>

      {/* Section 3: Team Overview + Recent Activity */}
      {/* <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <Card className="rounded-xl border border-border bg-card py-4 shadow-none ring-0 [--card-spacing:--spacing(4)]">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border pb-3">
            <CardTitle className="font-sans text-base font-semibold normal-case tracking-normal">
              Team Overview
            </CardTitle>
            <span className="text-xs font-medium text-muted-foreground">
              {DEPARTMENT_GROUPS.length} departments
            </span>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {DEPARTMENT_GROUPS.map((group, idx) => (
              <div key={group.name} className="flex flex-col gap-2.5">
                {idx > 0 && <Separator className="mb-1" />}
                <span className="text-xs font-medium text-muted-foreground">
                  {group.name}
                </span>
                {group.members.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between gap-4"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <MemberAvatar member={member} size="default" />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-foreground">
                          {member.name}
                        </p>
                        <p className="truncate text-[13px] text-muted-foreground">
                          {member.designation}
                        </p>
                      </div>
                    </div>
                    <div className="flex w-28 shrink-0 items-center gap-2">
                      <Progress
                        value={member.completion}
                        className={cn(
                          "flex-1 gap-0 [&_[data-slot=progress-track]]:h-1.5 [&_[data-slot=progress-track]]:rounded-full [&_[data-slot=progress-indicator]]:rounded-full",
                          member.completion >= 80
                            ? "[&_[data-slot=progress-indicator]]:bg-emerald-600 dark:[&_[data-slot=progress-indicator]]:bg-emerald-500"
                            : "[&_[data-slot=progress-indicator]]:bg-primary"
                        )}
                      />
                      <span className="text-xs font-medium text-muted-foreground tabular-nums">
                        {member.completion}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-xl border border-border bg-card py-4 shadow-none ring-0 [--card-spacing:--spacing(4)]">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border pb-3">
            <CardTitle className="font-sans text-base font-semibold normal-case tracking-normal">
              Recent Activity
            </CardTitle>
            <span className="text-xs font-medium text-muted-foreground">
              Live
            </span>
          </CardHeader>
          <CardContent>
            <ol className="flex flex-col gap-4">
              {RECENT_ACTIVITY.map((activity) => {
                const meta = ACTIVITY_META[activity.type];
                const Icon = meta.icon;
                return (
                  <li key={activity.id} className="flex items-start gap-2.5">
                    <span
                      className={cn(
                        "flex size-7 shrink-0 items-center justify-center rounded-full",
                        meta.className
                      )}
                    >
                      <Icon className="size-3.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] text-foreground">
                        <span className="font-medium">{activity.actor}</span>{" "}
                        {activity.detail}{" "}
                        <span
                          className={cn(
                            "font-medium",
                            activity.type === "overdue" &&
                            "text-red-700 dark:text-red-400"
                          )}
                        >
                          {activity.target}
                        </span>
                      </p>
                      <span className="text-xs text-muted-foreground">
                        {activity.time}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ol>
          </CardContent>
        </Card>
      </section> */}
    </div>
  );
}

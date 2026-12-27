import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  FileUp,
  Flag,
  Menu,
  PieChart,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ThemeToggle } from "@/app/auth/_components/theme-toggle";
import {
  PriorityBadge,
  StatusBadge,
} from "@/components/dashboard/status-badges";
import type { Priority, TaskStatus } from "@/components/dashboard/data";

const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#roles", label: "Roles" },
];

const HERO_TASKS: {
  title: string;
  assignee: string;
  priority: Priority;
  status: TaskStatus;
}[] = [
  {
    title: "Audit Q4 API rate limits",
    assignee: "Marcus Chen",
    priority: "High",
    status: "In Progress",
  },
  {
    title: "Landing page update",
    assignee: "Rahim Hasan",
    priority: "Medium",
    status: "Done",
  },
  {
    title: "Migrate billing webhooks",
    assignee: "Karim Rahman",
    priority: "Low",
    status: "To Do",
  },
  {
    title: "Finalize SSO SAML metadata",
    assignee: "Sofia Patel",
    priority: "High",
    status: "Overdue",
  },
];

const FEATURES = [
  {
    icon: UserCheck,
    title: "Task assignment",
    description:
      "Delegate tasks to specific teammates with clear descriptions and single-owner accountability.",
  },
  {
    icon: Flag,
    title: "Priority and due dates",
    description:
      "Highlight urgent deliverables with High, Medium, and Low priority pills and firm due dates.",
  },
  {
    icon: PieChart,
    title: "Status tracking",
    description:
      "Monitor progress across To Do, In Progress, Done, and Overdue states in real time.",
  },
  {
    icon: BellRing,
    title: "Reminders",
    description:
      "Schedule custom date and time nudges directly from any task row so deadlines never slip.",
  },
  {
    icon: Users,
    title: "Team management",
    description:
      "Add team members with photos and designations, and organize them by department.",
  },
  {
    icon: FileUp,
    title: "Document upload on completion",
    description:
      "Require or attach supporting files and deliverables when a member marks a task complete.",
  },
];

const STEPS = [
  {
    number: "1",
    title: "Add your team members",
    description:
      "Invite teammates with their name, email, and department role so they're ready for task assignments.",
  },
  {
    number: "2",
    title: "Assign tasks with priority and due date",
    description:
      "Set clear expectations with High, Medium, or Low priority, deadlines, and optional reminders.",
  },
  {
    number: "3",
    title: "Members complete tasks from an email link, no login needed",
    description:
      "Assignees open their secure email link, upload completion documents, and mark work Done in one click.",
  },
];

const DEPARTMENTS = [
  {
    role: "Marketing Head",
    summary: "Assigns campaign tasks & reviews launch assets",
  },
  {
    role: "Development Head",
    summary: "Assigns sprint deliverables & tracks blockers",
  },
  {
    role: "Deployment / Support Head",
    summary: "Assigns release checks & customer escalations",
  },
];

const FOOTER_GROUPS = [
  {
    title: "Product",
    links: [
      { href: "#features", label: "Features" },
      { href: "#how-it-works", label: "How It Works" },
      { href: "#roles", label: "Organization Roles" },
    ],
  },
  {
    title: "Account",
    links: [
      { href: "/auth/login", label: "Log In" },
      { href: "/auth/register", label: "Create Account" },
      { href: "/dashboard", label: "Dashboard" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "#", label: "Privacy Policy" },
      { href: "#", label: "Terms of Service" },
    ],
  },
];

export const metadata: Metadata = {
  title: "3S Softech Ltd. — Assign tasks. Track progress. Get things done.",
  description:
    "A focused task management product by 3S Softech Ltd. where team leads delegate priorities, track deadlines, and receive completion proof without noisy chat threads.",
};

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* 1. Sticky Navbar */}
      <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur-xs">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:px-6">
          <Link href="/" className="flex shrink-0 items-center">
            <BrandLogo size="md" />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle />
            <Button
              variant="ghost"
              nativeButton={false}
              render={<Link href="/auth/login" />}
              className="h-9 rounded-lg px-4 text-sm font-medium normal-case tracking-normal text-muted-foreground hover:text-foreground"
            >
              Log In
            </Button>
            <Button
              nativeButton={false}
              render={<Link href="/auth/register" />}
              className="h-9 rounded-lg px-4 text-sm font-medium normal-case tracking-normal shadow-xs"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <Sheet>
              <SheetTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Toggle navigation menu"
                    className="rounded-lg"
                  />
                }
              >
                <Menu className="size-5" aria-hidden="true" />
              </SheetTrigger>
              <SheetContent
                side="right"
                showCloseButton={false}
                className="w-72 border-l border-border bg-card p-0"
              >
                <SheetHeader className="flex flex-row items-center justify-between border-b border-border px-5 py-4">
                  <SheetTitle className="font-sans text-base font-semibold normal-case tracking-normal">
                    3S Softech Ltd.
                  </SheetTitle>
                  <SheetClose
                    render={
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        aria-label="Close navigation menu"
                        className="rounded-md text-muted-foreground hover:text-foreground"
                      />
                    }
                  >
                    <X className="size-4" aria-hidden="true" />
                  </SheetClose>
                </SheetHeader>
                <div className="flex flex-col gap-1 p-4">
                  {NAV_LINKS.map((link) => (
                    <SheetClose
                      key={link.href}
                      render={
                        <a
                          href={link.href}
                          className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        />
                      }
                    >
                      {link.label}
                    </SheetClose>
                  ))}
                  <Separator className="my-3" />
                  <div className="flex flex-col gap-2">
                    <Button
                      variant="outline"
                      nativeButton={false}
                      render={<Link href="/auth/login" />}
                      className="h-9 w-full rounded-lg text-sm font-medium normal-case tracking-normal"
                    >
                      Log In
                    </Button>
                    <Button
                      nativeButton={false}
                      render={<Link href="/auth/register" />}
                      className="h-9 w-full rounded-lg text-sm font-medium normal-case tracking-normal"
                    >
                      Get Started
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* 2. Hero Section */}
        <section className="px-4 py-10 sm:py-12 md:px-6 md:py-16 lg:py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              <Badge className="w-fit rounded-full border border-[#FDCB0A]/40 bg-[#FDCB0A]/15 px-3 py-1 text-xs font-medium normal-case tracking-normal text-foreground dark:text-[#FDCB0A]">
                <span className="size-1.5 rounded-full bg-[#FDCB0A]" />
                A focused product by 3S Softech Ltd.
              </Badge>

              <h1 className="text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl md:text-[34px] md:leading-[42px]">
                Assign tasks. Track progress. Get things done.
              </h1>

              <p className="max-w-prose text-pretty text-sm leading-6 text-muted-foreground">
                A lightweight, structured task management product crafted by{" "}
                <span className="font-medium text-foreground">
                  3S Softech Ltd.
                </span>{" "}
                to help teams delegate priorities, track deadlines, and verify
                completion without noisy chat threads.
              </p>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                <Button
                  nativeButton={false}
                  render={<Link href="/auth/register" />}
                  className="h-10 w-full gap-2 rounded-lg px-5 text-sm font-medium normal-case tracking-normal shadow-xs sm:w-auto"
                >
                  Get Started
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
                <Button
                  variant="outline"
                  nativeButton={false}
                  render={<a href="#how-it-works" />}
                  className="h-10 w-full rounded-lg bg-card px-5 text-sm font-medium normal-case tracking-normal sm:w-auto"
                >
                  See How It Works
                </Button>
              </div>
            </div>

            {/* Right Product Mockup */}
            <div className="min-w-0 lg:col-span-7">
              <div className="rounded-xl border border-[#FDCB0A]/30 bg-[#FDCB0A]/10 p-3 sm:p-4 md:p-6 dark:bg-[#FDCB0A]/5">
                <Card className="overflow-hidden rounded-xl border border-border bg-card py-0 shadow-sm ring-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-3 sm:px-4">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="size-2.5 shrink-0 rounded-full bg-[#FDCB0A]" />
                      <span className="truncate text-xs font-medium text-foreground">
                        My Team — Active Tasks
                      </span>
                    </div>
                    <Badge className="shrink-0 rounded-md bg-[#FDCB0A] px-2.5 py-1 text-xs font-semibold normal-case tracking-normal text-[#18191C]">
                      + Add Task
                    </Badge>
                  </div>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader className="bg-muted/50">
                        <TableRow className="hover:bg-transparent">
                          <TableHead className="h-10 px-3 text-xs font-medium normal-case tracking-normal sm:px-4">
                            Task
                          </TableHead>
                          <TableHead className="hidden h-10 px-3 text-xs font-medium normal-case tracking-normal sm:table-cell sm:px-4">
                            Assignee
                          </TableHead>
                          <TableHead className="h-10 px-3 text-xs font-medium normal-case tracking-normal sm:px-4">
                            Priority
                          </TableHead>
                          <TableHead className="h-10 px-3 text-xs font-medium normal-case tracking-normal sm:px-4">
                            Status
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {HERO_TASKS.map((task) => (
                          <TableRow key={task.title}>
                            <TableCell className="max-w-[160px] truncate px-3 py-2.5 text-xs font-medium text-foreground sm:max-w-none sm:px-4 sm:py-3">
                              {task.title}
                            </TableCell>
                            <TableCell className="hidden px-3 py-2.5 text-[13px] text-muted-foreground sm:table-cell sm:px-4 sm:py-3">
                              {task.assignee}
                            </TableCell>
                            <TableCell className="px-3 py-2.5 sm:px-4 sm:py-3">
                              <PriorityBadge priority={task.priority} />
                            </TableCell>
                            <TableCell className="px-3 py-2.5 sm:px-4 sm:py-3">
                              <StatusBadge status={task.status} />
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Features (3x2 Grid) */}
        <section
          id="features"
          className="border-y border-border bg-card px-4 py-14 md:px-6 md:py-16"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-8">
            <div className="flex max-w-xl flex-col gap-2">
              <h2 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                Everything your team needs to stay aligned
              </h2>
              <p className="text-pretty text-sm text-muted-foreground">
                Built for clarity without bloated dashboards. Every feature maps
                directly to daily execution.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map(({ icon: Icon, title, description }) => (
                <Card
                  key={title}
                  className="rounded-xl border border-border bg-background py-5 shadow-none ring-0 transition-transform duration-150 hover:-translate-y-0.5 [--card-spacing:--spacing(5)]"
                >
                  <CardContent className="flex flex-col gap-2.5">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-[#FDCB0A]/20 text-[#35363A] dark:bg-[#FDCB0A]/15 dark:text-[#FDCB0A]">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold text-foreground">
                      {title}
                    </h3>
                    <p className="text-pretty text-[13px] leading-relaxed text-muted-foreground">
                      {description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 4. How It Works */}
        <section id="how-it-works" className="px-4 py-14 md:px-6 md:py-16">
          <div className="mx-auto flex max-w-7xl flex-col gap-8">
            <div className="flex max-w-xl flex-col gap-2">
              <h2 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                How it works
              </h2>
              <p className="text-pretty text-sm text-muted-foreground">
                Go from setup to completed deliverables in three straightforward
                steps.
              </p>
            </div>

            <div className="relative grid grid-cols-1 gap-5 md:grid-cols-3">
              <div
                aria-hidden="true"
                className="absolute inset-x-12 top-5 hidden h-px bg-border md:block"
              />
              {STEPS.map((step) => (
                <Card
                  key={step.number}
                  className="relative rounded-xl border border-border bg-card py-5 shadow-none ring-0 [--card-spacing:--spacing(5)]"
                >
                  <CardContent className="flex flex-col gap-3">
                    <span className="z-10 flex size-10 items-center justify-center rounded-full bg-[#FDCB0A] text-base font-semibold text-[#18191C] shadow-xs">
                      {step.number}
                    </span>
                    <h3 className="text-base font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="text-pretty text-[13px] leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Built for your organization */}
        <section
          id="roles"
          className="border-t border-border bg-card px-4 py-14 md:px-6 md:py-16"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-8">
            <div className="flex max-w-xl flex-col gap-2">
              <h2 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                Built for your organization
              </h2>
              <p className="text-pretty text-sm text-muted-foreground">
                Clear delegation from leadership down to department heads and
                individual contributors.
              </p>
            </div>

            <div className="flex flex-col items-center gap-5 rounded-xl border border-border bg-background p-6 md:p-8">
              <Card className="w-full max-w-xs rounded-xl border border-[#FDCB0A]/60 bg-card py-4 text-center shadow-xs ring-0 [--card-spacing:--spacing(4)]">
                <CardContent className="flex flex-col items-center gap-1.5">
                  <Badge className="rounded-full bg-[#FDCB0A]/20 px-2.5 py-0.5 text-xs font-medium normal-case tracking-normal text-foreground dark:text-[#FDCB0A]">
                    Top Head
                  </Badge>
                  <p className="text-base font-semibold text-foreground">
                    Organization Lead
                  </p>
                  <p className="text-[13px] text-muted-foreground">
                    Assigns cross-team goals &amp; monitors overall progress
                  </p>
                </CardContent>
              </Card>

              <div aria-hidden="true" className="h-6 w-px bg-border" />

              <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3">
                {DEPARTMENTS.map((dept) => (
                  <Card
                    key={dept.role}
                    className="rounded-xl border border-border bg-card py-4 shadow-none ring-0 [--card-spacing:--spacing(4)]"
                  >
                    <CardContent className="flex flex-col gap-1.5">
                      <span className="text-xs font-medium text-primary">
                        {dept.role}
                      </span>
                      <p className="text-[13px] text-muted-foreground">
                        {dept.summary}
                      </p>
                      <Separator className="my-2" />
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-foreground">
                          Members
                        </span>
                        <span className="text-muted-foreground">
                          Complete &amp; upload docs
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. Final CTA Band */}
        <section className="bg-[#35363A] px-4 py-14 text-white md:px-6 md:py-16 dark:border-t dark:border-border dark:bg-[#121316]">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 text-center">
            <h2 className="text-balance text-2xl font-semibold tracking-tight md:text-[28px]">
              Ready to organize your team&apos;s work?
            </h2>
            <p className="max-w-lg text-sm text-white/85">
              Set up your workspace in under two minutes and give your team a
              calmer way to ship.
            </p>
            <Button
              nativeButton={false}
              render={<Link href="/auth/register" />}
              className="h-10 rounded-lg bg-[#FDCB0A] px-6 text-sm font-semibold normal-case tracking-normal text-[#18191C] shadow-xs hover:bg-[#eab308]"
            >
              Get Started
            </Button>
          </div>
        </section>
      </main>

      {/* 7. Footer */}
      <footer className="border-t border-border bg-card px-4 py-10 md:px-6">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="flex flex-col items-start gap-3 sm:col-span-2 md:col-span-1">
            <BrandLogo variant="full" size="sm" />
            <p className="text-[13px] text-muted-foreground">
              A focused task management product by 3S Softech Ltd. — taking
              technology forward.
            </p>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <div key={group.title} className="flex flex-col gap-2">
              <span className="text-xs font-medium text-foreground">
                {group.title}
              </span>
              {group.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <Separator className="mx-auto mt-8 max-w-7xl" />
        <div className="mx-auto mt-6 flex max-w-7xl items-center justify-between">
          <p className="text-[13px] text-muted-foreground">
            © 2026 3S Softech Ltd. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

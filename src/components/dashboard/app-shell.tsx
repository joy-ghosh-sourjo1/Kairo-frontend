"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  CheckSquare,
  Home,
  ListChecks,
  LogOut,
  Search,
  Settings,
  User,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { KairoLogo } from "@/components/kairo-logo";
import { ThemeToggle } from "@/app/auth/_components/theme-toggle";
import { MemberAvatar } from "./status-badges";
import { AuthApi } from "@/lib/api/authApi";
import { getErrorMessage } from "@/lib/apiClient";
import { useAuth } from "@/lib/auth/authProvider";
import Image from "next/image";

function getInitials(name?: string) {
  if (!name) return "?";
  return name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const NAV_ITEMS = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/my-tasks", label: "My Tasks", icon: CheckSquare },
  { href: "/team-members", label: "My Team Members", icon: Users },
  { href: "/team-tasks", label: "My Team Tasks", icon: ListChecks },
];

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "Home",
  "/my-tasks": "My Tasks",
  "/team-members": "My Team Members",
  "/team-tasks": "My Team Tasks",
  "/profile": "Profile",
};

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user, refetchUser } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const pageTitle = PAGE_TITLES[pathname] ?? "Kairo";

  async function handleLogout() {
    try {
      await AuthApi.logout();
      await refetchUser();
      toast.success("Signed out successfully");
      router.replace("/auth/login");
    } catch (err) {
      toast.error(getErrorMessage(err, "Unable to sign out"));
    }
  }
  return (
    <div className="flex min-h-screen bg-background pb-16 text-foreground md:pb-0">
      {/* Desktop Left Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col justify-between border-r border-sidebar-border bg-sidebar p-4 md:flex">
        <div className="flex flex-col gap-6">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center px-2 py-1">
            <KairoLogo size="sm" />
          </Link>

          {/* Primary Navigation (Exact Order) */}
          <nav aria-label="Main navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Workspace Footer */}
        <div className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="size-2 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-500" />
            <span className="truncate text-xs font-medium text-foreground">
              Core Product
            </span>
          </div>
          <Badge
            variant="secondary"
            className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums normal-case tracking-normal"
          >
            48
          </Badge>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border bg-card px-4 md:px-6">
          {/* Mobile Brand / Desktop Page Title */}
          <div className="flex items-center gap-2">
            <KairoLogo size="sm" showWordmark={false} className="md:hidden" />
            <span className="text-base font-semibold tracking-tight md:text-lg">
              {pageTitle}
            </span>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            {/* Search */}
            <div className="relative hidden w-64 lg:block">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                placeholder="Search tasks, people..."
                aria-label="Search workspace"
                className="h-9 rounded-lg border border-input bg-background pl-9 pr-3 text-[13px] focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
              />
            </div>

            <ThemeToggle />

            {/* Notifications */}
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Notifications"
              onClick={() =>
                toast.info("You're all caught up", {
                  description: "3 upcoming task reminders scheduled.",
                })
              }
              className="relative rounded-lg text-muted-foreground hover:text-foreground"
            >
              <Bell className="size-4" aria-hidden="true" />
              <span className="absolute right-2 top-2 size-2 rounded-full bg-primary" />
            </Button>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    className="h-9 gap-2 rounded-full pl-1 pr-2.5 normal-case tracking-normal"
                  />
                }
              >
                {user?.photo_url ? (
                  <Image
                    src={user.photo_url}
                    alt={user.name || "User"}
                    width={32}
                    height={32}
                    className="size-8 rounded-full object-cover"
                  />
                ) : (
                  <MemberAvatar
                    member={{
                      initials: getInitials(user?.name),
                      avatarClass: "bg-primary/10 text-primary",
                    }}
                    size="default"
                  />
                )}

                <span className="hidden text-xs font-medium text-foreground sm:inline">
                  {user?.name}
                </span>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-48 rounded-xl border border-border"
              >
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="normal-case tracking-normal">
                    <p className="text-sm font-medium text-foreground">
                      {user?.name}
                    </p>
                    <p className="text-xs font-normal text-muted-foreground">
                      {user?.email}
                    </p>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  nativeButton={false}
                  render={<Link href="/profile" />}
                  className="rounded-md text-xs normal-case tracking-normal"
                >
                  <User className="size-3.5" aria-hidden="true" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="rounded-md text-xs normal-case tracking-normal"
                  onClick={() => toast.info("Workspace settings coming soon")}
                >
                  <Settings className="size-3.5" aria-hidden="true" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  className="rounded-md text-xs normal-case tracking-normal"
                  onClick={handleLogout}
                >
                  <LogOut className="size-3.5" aria-hidden="true" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content */}
        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 md:p-6">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 grid h-16 grid-cols-4 border-t border-border bg-card md:hidden"
      >
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex flex-col items-center justify-center gap-1 px-1 text-[11px] font-medium",
                isActive ? "text-primary" : "text-muted-foreground"
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
              <span className="truncate">{label.replace("My ", "")}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

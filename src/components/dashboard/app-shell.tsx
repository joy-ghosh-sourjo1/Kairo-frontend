"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  CheckSquare,
  Home,
  ListChecks,
  LogOut,
  Settings,
  User,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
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
import { BrandLogo } from "@/components/brand-logo";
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
  { href: "/dashboard", label: "Home", mobileLabel: "Home", icon: Home },
  { href: "/my-tasks", label: "My Tasks", mobileLabel: "My Tasks", icon: CheckSquare },
  { href: "/team-tasks", label: "My Team Tasks", mobileLabel: "Team Tasks", icon: ListChecks },
  { href: "/team-members", label: "My Team Members", mobileLabel: "Members", icon: Users },
];

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "Home",
  "/my-tasks": "My Tasks",
  "/team-tasks": "My Team Tasks",
  "/team-members": "My Team Members",
  "/profile": "Profile",
};

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user, refeUserData } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const pageTitle = PAGE_TITLES[pathname] ?? "3S Softech Ltd.";

  async function handleLogout() {
    try {
      await AuthApi.logout();
      await refeUserData();
      toast.success("Signed out successfully");
      window.location.href = "/auth/login";
    } catch (err) {
      toast.error(getErrorMessage(err, "Unable to sign out"));
    }
  }
  return (
    <div className="flex min-h-screen bg-background pb-20 text-foreground md:pb-0">
      {/* Desktop Left Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-56 shrink-0 flex-col justify-between border-r border-sidebar-border bg-sidebar p-4 md:flex lg:w-60">
        <div className="flex flex-col gap-6">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center px-1 py-1">
            <BrandLogo size="sm" />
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
                      ? "bg-[#FDCB0A]/20 text-foreground ring-1 ring-[#FDCB0A]/40 dark:bg-primary/15 dark:text-primary dark:ring-primary/30"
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
              3S Softech Ltd.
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
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-4 md:px-6">
          {/* Mobile Brand / Desktop Page Title */}
          <div className="flex min-w-0 items-center gap-2.5">
            <BrandLogo
              size="sm"
              showWordmark={false}
              className="shrink-0 md:hidden"
            />
            <span className="truncate text-base font-semibold tracking-tight md:text-lg">
              {pageTitle}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 md:gap-3">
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
              <span className="absolute right-2 top-2 size-2 rounded-full bg-[#FDCB0A] ring-2 ring-card" />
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
        className="fixed inset-x-0 bottom-0 z-30 grid h-16 grid-cols-4 border-t border-border bg-card/95 backdrop-blur-xs md:hidden"
      >
        {NAV_ITEMS.map(({ href, mobileLabel, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex min-w-0 flex-col items-center justify-center gap-1 px-1 text-[11px] font-medium transition-colors",
                isActive
                  ? "text-foreground dark:text-primary"
                  : "text-muted-foreground"
              )}
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              <span className="max-w-full truncate">{mobileLabel}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

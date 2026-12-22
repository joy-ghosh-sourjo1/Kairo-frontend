"use client";

import { Camera, KeyRound, Save } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { CURRENT_USER } from "@/components/dashboard/data";
import { ActiveBadge } from "@/components/dashboard/status-badges";

const DEPARTMENTS = [
  { value: "Development", label: "Development" },
  { value: "Marketing", label: "Marketing" },
  { value: "Deployment / Support", label: "Deployment / Support" },
];

export default function ProfilePage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <section className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Profile
        </h1>
        <p className="text-[13px] text-muted-foreground">
          Manage your personal details, profile photo, and account security.
        </p>
      </section>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        {/* Left: Profile Summary Card */}
        <Card className="rounded-xl border border-border bg-card py-6 shadow-none ring-0 [--card-spacing:--spacing(6)]">
          <CardContent className="flex flex-col items-center gap-4 text-center">
            <div className="relative">
              <Avatar className="size-20 after:border-0">
                <AvatarFallback className="bg-primary/10 text-lg font-semibold text-primary">
                  {CURRENT_USER.initials}
                </AvatarFallback>
              </Avatar>
              <Label
                htmlFor="profile-photo"
                aria-label="Upload profile photo"
                className="absolute -bottom-1 -right-1 flex size-8 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-xs transition-colors hover:border-primary hover:text-primary"
              >
                <Camera className="size-4" aria-hidden="true" />
                <Input
                  id="profile-photo"
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      toast.info("Photo selected", { description: file.name });
                    }
                  }}
                />
              </Label>
            </div>

            <div className="flex flex-col items-center gap-1">
              <h2 className="text-base font-semibold text-foreground">
                {CURRENT_USER.name}
              </h2>
              <p className="text-[13px] text-muted-foreground">
                {CURRENT_USER.email}
              </p>
              <div className="mt-1.5 flex items-center gap-2">
                <ActiveBadge isActive={CURRENT_USER.isActive} />
                <Badge
                  variant="secondary"
                  className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium normal-case tracking-normal"
                >
                  {CURRENT_USER.department}
                </Badge>
              </div>
            </div>

            <Separator />

            <div className="flex w-full flex-col gap-2.5 text-left text-[13px]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">Designation</span>
                <span className="font-medium text-foreground">
                  {CURRENT_USER.designation}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">Member since</span>
                <span className="font-medium text-foreground tabular-nums">
                  {CURRENT_USER.createdAt}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">Task completion</span>
                <span className="font-medium text-foreground tabular-nums">
                  {CURRENT_USER.completion}%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Right: Account Forms */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          {/* Personal Information */}
          <Card className="rounded-xl border border-border bg-card py-0 shadow-none ring-0">
            <CardHeader className="border-b border-border px-6 py-4">
              <CardTitle className="font-sans text-base font-semibold normal-case tracking-normal">
                Personal Information
              </CardTitle>
              <CardDescription className="text-[13px]">
                Update your name, contact details, and workspace role.
              </CardDescription>
            </CardHeader>

            <CardContent className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor="profile-name"
                  className="text-xs font-medium normal-case tracking-normal text-foreground"
                >
                  Full Name
                </Label>
                <Input
                  id="profile-name"
                  defaultValue={CURRENT_USER.name}
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor="profile-email"
                  className="text-xs font-medium normal-case tracking-normal text-foreground"
                >
                  Email
                </Label>
                <Input
                  id="profile-email"
                  type="email"
                  defaultValue={CURRENT_USER.email}
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor="profile-designation"
                  className="text-xs font-medium normal-case tracking-normal text-foreground"
                >
                  Designation
                </Label>
                <Input
                  id="profile-designation"
                  defaultValue={CURRENT_USER.designation}
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="text-xs font-medium normal-case tracking-normal text-foreground">
                  Department
                </Label>
                <Select
                  items={DEPARTMENTS}
                  defaultValue={CURRENT_USER.department}
                >
                  <SelectTrigger className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm">
                    <SelectValue placeholder="Department" />
                  </SelectTrigger>
                  <SelectContent className="rounded-lg border border-border">
                    {DEPARTMENTS.map((dept) => (
                      <SelectItem
                        key={dept.value}
                        value={dept.value}
                        className="rounded-md text-sm"
                      >
                        {dept.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>

            <CardFooter className="justify-end border-t border-border bg-background/60 px-6 py-4">
              <Button
                type="button"
                onClick={() =>
                  toast.success("Profile updated", {
                    description: "Your personal details have been saved.",
                  })
                }
                className="h-9 gap-2 rounded-lg px-4 text-sm font-medium normal-case tracking-normal"
              >
                <Save className="size-4" aria-hidden="true" />
                Save Changes
              </Button>
            </CardFooter>
          </Card>

          {/* Password & Notifications */}
          <Card className="rounded-xl border border-border bg-card py-0 shadow-none ring-0">
            <CardHeader className="border-b border-border px-6 py-4">
              <CardTitle className="font-sans text-base font-semibold normal-case tracking-normal">
                Security &amp; Preferences
              </CardTitle>
              <CardDescription className="text-[13px]">
                Change your password and configure reminder notifications.
              </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col gap-5 p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="flex flex-col gap-1.5">
                  <Label
                    htmlFor="current-password"
                    className="text-xs font-medium normal-case tracking-normal text-foreground"
                  >
                    Current Password
                  </Label>
                  <Input
                    id="current-password"
                    type="password"
                    placeholder="••••••••"
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label
                    htmlFor="new-password"
                    className="text-xs font-medium normal-case tracking-normal text-foreground"
                  >
                    New Password
                  </Label>
                  <Input
                    id="new-password"
                    type="password"
                    placeholder="At least 8 characters"
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label
                    htmlFor="confirm-password"
                    className="text-xs font-medium normal-case tracking-normal text-foreground"
                  >
                    Confirm Password
                  </Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    placeholder="Repeat new password"
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
                  />
                </div>
              </div>

              <Separator />

              <div className="flex items-center justify-between gap-4 rounded-lg border border-border bg-background/60 px-4 py-3">
                <div className="flex flex-col gap-0.5">
                  <Label
                    htmlFor="email-reminders"
                    className="text-xs font-medium normal-case tracking-normal text-foreground"
                  >
                    Email Task Reminders
                  </Label>
                  <span className="text-xs text-muted-foreground">
                    Receive email notifications when tasks are assigned or due
                    soon.
                  </span>
                </div>
                <Switch
                  id="email-reminders"
                  defaultChecked
                  onCheckedChange={(checked) =>
                    toast.info(
                      checked
                        ? "Email reminders enabled"
                        : "Email reminders paused"
                    )
                  }
                  className="rounded-full [&_[data-slot=switch-thumb]]:rounded-full"
                />
              </div>
            </CardContent>

            <CardFooter className="justify-end border-t border-border bg-background/60 px-6 py-4">
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  toast.success("Password updated", {
                    description: "Your password has been changed.",
                  })
                }
                className="h-9 gap-2 rounded-lg px-4 text-sm font-medium normal-case tracking-normal"
              >
                <KeyRound className="size-4" aria-hidden="true" />
                Update Password
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Camera, KeyRound, Save, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { CURRENT_USER } from "@/components/dashboard/data";
import { ActiveBadge } from "@/components/dashboard/status-badges";
import { UploadApi } from "@/lib/api/uploadsApi";

export default function ProfilePage() {
  const [name, setName] = useState(CURRENT_USER.name);
  const [email, setEmail] = useState(CURRENT_USER.email);
  const [phoneNumber, setPhoneNumber] = useState(
    CURRENT_USER.phoneNumber ?? ""
  );
  const [designation, setDesignation] = useState(CURRENT_USER.designation);
  const [dept, setDept] = useState(CURRENT_USER.department);
  const [photoUrl, setPhotoUrl] = useState(CURRENT_USER.photoUrl ?? "");

  const handlePhotoFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    setPhotoUrl(previewUrl);
    toast.info("Photo selected", { description: file.name });
    try{      
      const res = await UploadApi.uploadPhoto(file);
      setPhotoUrl(res.data.url);
      toast.success("Photo uploaded", { description: file.name });
    } catch (error) {
      toast.error("Failed to upload photo");
    }
  };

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
            <Avatar className="size-20 after:border-0">
              {photoUrl ? (
                <AvatarImage src={photoUrl} alt={name} />
              ) : null}
              <AvatarFallback className="bg-primary/10 text-lg font-semibold text-primary">
                {CURRENT_USER.initials}
              </AvatarFallback>
            </Avatar>

            <div className="flex flex-col items-center gap-1">
              <h2 className="text-base font-semibold text-foreground">
                {name}
              </h2>
              <p className="text-[13px] text-muted-foreground">{email}</p>
              <div className="mt-1.5 flex flex-wrap items-center justify-center gap-2">
                <ActiveBadge isActive={CURRENT_USER.isActive} />
                <Badge
                  variant="secondary"
                  className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium normal-case tracking-normal"
                >
                  {dept}
                </Badge>
              </div>
            </div>

            <Separator />

            <div className="flex w-full flex-col gap-2.5 text-left text-[13px]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">Designation</span>
                <span className="font-medium text-foreground">
                  {designation}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">Phone</span>
                <span className="font-medium text-foreground tabular-nums">
                  {phoneNumber || "—"}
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
          {/* Profile Photo (Separate Section) */}
          <Card className="rounded-xl border border-border bg-card py-0 shadow-none ring-0">
            <CardHeader className="border-b border-border px-6 py-4">
              <CardTitle className="font-sans text-base font-semibold normal-case tracking-normal">
                Profile Photo
              </CardTitle>
              <CardDescription className="text-[13px]">
                Upload a photo to update your profile avatar.
              </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
              <div className="relative shrink-0 self-start sm:self-center">
                <Avatar className="size-20 after:border-0">
                  {photoUrl ? (
                    <AvatarImage src={photoUrl} alt={name} />
                  ) : null}
                  <AvatarFallback className="bg-primary/10 text-lg font-semibold text-primary">
                    {CURRENT_USER.initials}
                  </AvatarFallback>
                </Avatar>
                <span className="absolute -bottom-1 -right-1 flex size-7 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-xs">
                  <Camera className="size-3.5" aria-hidden="true" />
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-2">
                <p className="text-xs text-muted-foreground">
                  Recommended: Square image (JPG, PNG, or WebP).
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <Label
                    htmlFor="profile-photo-file"
                    className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-input bg-background px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    <Upload className="size-3.5" aria-hidden="true" />
                    Upload Photo
                    <Input
                      id="profile-photo-file"
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={handlePhotoFileChange}
                    />
                  </Label>

                  {photoUrl ? (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setPhotoUrl("");
                        toast.info("Photo removed");
                      }}
                      className="h-8 gap-1.5 rounded-lg px-2.5 text-xs font-medium text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="size-3.5" aria-hidden="true" />
                      Remove
                    </Button>
                  ) : null}
                </div>
              </div>
            </CardContent>

            <CardFooter className="justify-end border-t border-border bg-background/60 px-6 py-4">
              <Button
                type="button"
                onClick={() =>
                  toast.success("Photo updated", {
                    description: "Your profile photo has been saved.",
                  })
                }
                className="h-9 gap-2 rounded-lg px-4 text-sm font-medium normal-case tracking-normal"
              >
                <Save className="size-4" aria-hidden="true" />
                Save Photo
              </Button>
            </CardFooter>
          </Card>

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
                  value={name}
                  onChange={(e) => setName(e.target.value)}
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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor="profile-phone"
                  className="text-xs font-medium normal-case tracking-normal text-foreground"
                >
                  Phone Number
                </Label>
                <Input
                  id="profile-phone"
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+880 1XXX-XXXXXX"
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
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
                />
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <Label
                  htmlFor="profile-dept"
                  className="text-xs font-medium normal-case tracking-normal text-foreground"
                >
                  Department
                </Label>
                <Input
                  id="profile-dept"
                  value={dept}
                  onChange={(e) => setDept(e.target.value)}
                  placeholder="Enter department"
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
                />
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

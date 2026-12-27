"use client";

import { useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import {
  Camera,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Save,
  Trash2,
  Upload,
} from "lucide-react";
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
import { ActiveBadge } from "@/components/dashboard/status-badges";
import { AuthApi } from "@/lib/api/authApi";
import { UploadApi } from "@/lib/api/uploadsApi";
import { getErrorMessage } from "@/lib/apiClient";
import { useAuth } from "@/lib/auth/authProvider";
import { cn } from "cn";

function getInitials(name?: string | null) {
  if (!name) return "?";
  return name
    .trim()
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function formatDate(iso?: string | null) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          Profile
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage your personal details, profile photo, and account security.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left: Profile Summary Card */}
        <Card className="rounded-xl border border-border/60 bg-card shadow-sm hover:shadow-md transition-shadow duration-200 h-fit">
          <CardContent className="flex flex-col items-center gap-4 pt-6">
            <Avatar className="size-20 border-2 border-border/50 shadow-sm after:border-0">
              {user?.photo_url ? (
                <AvatarImage src={user.photo_url} alt={user.name} />
              ) : null}
              <AvatarFallback className="bg-primary/10 text-lg font-semibold text-primary">
                {getInitials(user?.name)}
              </AvatarFallback>
            </Avatar>

            <div className="flex flex-col items-center gap-1 text-center">
              <h2 className="text-base font-semibold text-foreground">
                {user?.name}
              </h2>
              <p className="text-sm text-muted-foreground break-all">
                {user?.email}
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
                <ActiveBadge isActive={user?.is_active ?? true} />
                {user?.dept ? (
                  <Badge
                    variant="secondary"
                    className="rounded-full px-2.5 py-0.5 text-xs font-medium normal-case"
                  >
                    {user.dept}
                  </Badge>
                ) : null}
              </div>
            </div>

            <Separator className="my-1" />

            <div className="flex w-full flex-col gap-2 text-left text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground font-medium">Designation</span>
                <span className="font-medium text-foreground text-right">
                  {user?.designation || "—"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground font-medium">Phone</span>
                <span className="font-medium tabular-nums text-foreground text-right">
                  {user?.phone_number || "—"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground font-medium">Member since</span>
                <span className="font-medium tabular-nums text-foreground text-right">
                  {formatDate(user?.created_at)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Right: Account Forms */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          <PhotoCard />
          <PersonalInfoCard />
          <SecurityCard />
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Photo Card
───────────────────────────────────────────── */
function PhotoCard() {
  const { user, refeUserData } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [pendingFile, setPendingFile] = useState<File | null>(null);

  const displayUrl = preview ?? user?.photo_url ?? null;

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (preview) URL.revokeObjectURL(preview);
    setPreview(URL.createObjectURL(file));
    setPendingFile(file);
  }

  function clearSelection() {
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    setPendingFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  const { mutate: savePhoto, isPending } = useMutation({
    mutationFn: () => {
      if (!pendingFile) return Promise.resolve(null);
      return UploadApi.uploadPhoto(pendingFile);
    },
    onSuccess: async () => {
      toast.success("Photo updated");
      clearSelection();
      await refeUserData();
    },
    onError: (err) => {
      toast.error(getErrorMessage(err, "Failed to upload photo"));
    },
  });

  return (
    <Card className="rounded-xl border border-border/60 bg-card shadow-sm hover:shadow-md transition-shadow duration-200">
      <CardHeader className="border-b border-border/40">
        <CardTitle className="text-base font-semibold normal-case">
          Profile Photo
        </CardTitle>
        <CardDescription>
          Upload a photo to update your profile avatar.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col items-center gap-4 p-4 text-center sm:flex-row sm:items-start sm:gap-6 sm:p-6 sm:text-left">
        <div className="relative shrink-0">
          <Avatar className="size-20 border-2 border-border/50 shadow-sm after:border-0">
            {displayUrl ? (
              <AvatarImage src={displayUrl} alt={user?.name ?? "Profile"} />
            ) : null}
            <AvatarFallback className="bg-primary/10 text-lg font-semibold text-primary">
              {getInitials(user?.name)}
            </AvatarFallback>
          </Avatar>
          <span className="absolute -bottom-1 -right-1 flex size-6 items-center justify-center rounded-full border-2 border-card bg-primary/15 text-primary shadow-sm">
            <Camera className="size-3" aria-hidden="true" />
          </span>
        </div>

        <div className="flex-1">
          <p className="mb-3 text-xs text-muted-foreground">
            Recommended: Square image, JPG, PNG, or WebP, up to 2 MB.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <Label
              htmlFor="profile-photo-file"
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-input bg-background px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted active:bg-muted"
            >
              <Upload className="size-3.5" aria-hidden="true" />
              Choose Photo
              <Input
                ref={fileInputRef}
                id="profile-photo-file"
                type="file"
                accept="image/*"
                className="sr-only"
                disabled={isPending}
                onChange={handleFileChange}
              />
            </Label>
            {pendingFile ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={isPending}
                onClick={clearSelection}
                className="h-8 gap-1.5 px-2.5 text-xs font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10"
              >
                <Trash2 className="size-3.5" aria-hidden="true" />
                Remove
              </Button>
            ) : null}
          </div>
          {pendingFile ? (
            <p className="mt-2 text-xs text-muted-foreground">
              ✓ Selected: {pendingFile.name}
            </p>
          ) : null}
        </div>
      </CardContent>

      <CardFooter className="justify-end border-t border-border/40 bg-muted/30">
        <Button
          type="button"
          size="sm"
          disabled={isPending || !pendingFile}
          onClick={() => savePhoto()}
          className="w-full gap-2 sm:w-auto"
        >
          {isPending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Save className="size-4" />
          )}
          Save Photo
        </Button>
      </CardFooter>
    </Card>
  );
}

/* ─────────────────────────────────────────────
   Personal Info Card
───────────────────────────────────────────── */
function PersonalInfoCard() {
  const { user, refeUserData } = useAuth();

  const { mutate: saveProfile, isPending } = useMutation({
    mutationFn: (payload: {
      name: string;
      phone_number: string;
      dept: string;
      designation: string;
    }) => AuthApi.updateProfile(payload),
    onSuccess: async () => {
      toast.success("Profile updated");
      await refeUserData();
    },
    onError: (err) => {
      toast.error(getErrorMessage(err, "Failed to update profile"));
    },
  });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = (data.get("name") as string).trim();
    if (!name) {
      toast.error("Name is required");
      return;
    }
    saveProfile({
      name,
      phone_number: (data.get("phone_number") as string).trim(),
      dept: (data.get("dept") as string).trim(),
      designation: (data.get("designation") as string).trim(),
    });
  }

  return (
    <Card className="rounded-xl border border-border/60 bg-card shadow-sm hover:shadow-md transition-shadow duration-200">
      <CardHeader className="border-b border-border/40">
        <CardTitle className="text-base font-semibold normal-case">
          Personal Information
        </CardTitle>
        <CardDescription>
          Update your name, contact details, and workspace role.
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-6">
          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="profile-name"
              className="text-xs font-medium text-foreground"
            >
              Full Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="profile-name"
              name="name"
              defaultValue={user?.name ?? ""}
              required
              disabled={isPending}
              className="h-9 text-sm border-border/60 hover:border-border/80 transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="profile-email"
              className="text-xs font-medium text-foreground"
            >
              Email
            </Label>
            <Input
              id="profile-email"
              type="email"
              value={user?.email ?? ""}
              readOnly
              disabled
              className="h-9 bg-muted/30 text-sm text-muted-foreground cursor-not-allowed"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="profile-phone"
              className="text-xs font-medium text-foreground"
            >
              Phone Number
            </Label>
            <Input
              id="profile-phone"
              name="phone_number"
              type="tel"
              defaultValue={user?.phone_number ?? ""}
              disabled={isPending}
              placeholder="01XXXXXXXXX"
              className="h-9 text-sm border-border/60 hover:border-border/80 transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="profile-designation"
              className="text-xs font-medium text-foreground"
            >
              Designation
            </Label>
            <Input
              id="profile-designation"
              name="designation"
              defaultValue={user?.designation ?? ""}
              disabled={isPending}
              placeholder="e.g. Product Designer"
              className="h-9 text-sm border-border/60 hover:border-border/80 transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <Label
              htmlFor="profile-dept"
              className="text-xs font-medium text-foreground"
            >
              Department
            </Label>
            <Input
              id="profile-dept"
              name="dept"
              defaultValue={user?.dept ?? ""}
              disabled={isPending}
              placeholder="e.g. Engineering"
              className="h-9 text-sm border-border/60 hover:border-border/80 transition-colors"
            />
          </div>
        </CardContent>

        <CardFooter className="justify-end border-t border-border/40 bg-muted/30">
          <Button type="submit" size="sm" disabled={isPending} className="w-full gap-2 sm:w-auto">
            {isPending ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Save className="size-4" />
            )}
            Save Changes
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

/* ─────────────────────────────────────────────
   Security Card (Change Password)
───────────────────────────────────────────── */
function SecurityCard() {
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const { mutate: changePassword, isPending } = useMutation({
    mutationFn: (payload: {
      current_password: string;
      new_password: string;
      confirm_password: string;
    }) => AuthApi.changePassword(payload),
    onSuccess: () => {
      toast.success("Password changed successfully");
      const form = document.querySelector(
        'form[data-form="change-password"]'
      ) as HTMLFormElement;
      form?.reset();
      setShowPassword({ current: false, new: false, confirm: false });
    },
    onError: (err) => {
      toast.error(getErrorMessage(err, "Failed to change password"));
    },
  });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const current_password = data.get("current_password") as string;
    const new_password = data.get("new_password") as string;
    const confirm_password = data.get("confirm_password") as string;

    if (new_password !== confirm_password) {
      toast.error("New passwords do not match");
      return;
    }
    if (new_password.length < 6) {
      toast.error("New password must be at least 6 characters");
      return;
    }
    if (current_password === new_password) {
      toast.error("New password must be different from current password");
      return;
    }

    changePassword({ current_password, new_password, confirm_password });
  }

  return (
    <Card className="rounded-xl border border-border/60 bg-card shadow-sm hover:shadow-md transition-shadow duration-200">
      <CardHeader className="border-b border-border/40">
        <CardTitle className="text-base font-semibold normal-case">
          Change Password
        </CardTitle>
        <CardDescription>
          Update your account password. You'll need your current password to
          confirm.
        </CardDescription>
      </CardHeader>

      <form data-form="change-password" onSubmit={handleSubmit}>
        <CardContent className="grid grid-cols-1 gap-4 p-4 sm:p-6 md:grid-cols-3">
          {/* Current Password */}
          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="current-password"
              className="text-xs font-medium text-foreground"
            >
              Current Password
            </Label>
            <div className="relative">
              <Input
                id="current-password"
                name="current_password"
                type={showPassword.current ? "text" : "password"}
                required
                disabled={isPending}
                placeholder="••••••••"
                className="h-9 pr-9 text-sm border-border/60 hover:border-border/80 transition-colors"
              />
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="absolute right-0 top-0 h-9 w-9 text-muted-foreground hover:text-foreground"
                onClick={() =>
                  setShowPassword((p) => ({ ...p, current: !p.current }))
                }
              >
                {showPassword.current ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </Button>
            </div>
          </div>

          {/* New Password */}
          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="new-password"
              className="text-xs font-medium text-foreground"
            >
              New Password
            </Label>
            <div className="relative">
              <Input
                id="new-password"
                name="new_password"
                type={showPassword.new ? "text" : "password"}
                required
                disabled={isPending}
                placeholder="At least 6 characters"
                className="h-9 pr-9 text-sm border-border/60 hover:border-border/80 transition-colors"
              />
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="absolute right-0 top-0 h-9 w-9 text-muted-foreground hover:text-foreground"
                onClick={() =>
                  setShowPassword((p) => ({ ...p, new: !p.new }))
                }
              >
                {showPassword.new ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </Button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="confirm-password"
              className="text-xs font-medium text-foreground"
            >
              Confirm Password
            </Label>
            <div className="relative">
              <Input
                id="confirm-password"
                name="confirm_password"
                type={showPassword.confirm ? "text" : "password"}
                required
                disabled={isPending}
                placeholder="Repeat new password"
                className="h-9 pr-9 text-sm border-border/60 hover:border-border/80 transition-colors"
              />
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="absolute right-0 top-0 h-9 w-9 text-muted-foreground hover:text-foreground"
                onClick={() =>
                  setShowPassword((p) => ({ ...p, confirm: !p.confirm }))
                }
              >
                {showPassword.confirm ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </Button>
            </div>
          </div>
        </CardContent>

        <CardFooter className="justify-end border-t border-border/40 bg-muted/30">
          <Button
            type="submit"
            variant="outline"
            size="sm"
            disabled={isPending}
            className="w-full gap-2 sm:w-auto"
          >
            {isPending ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <KeyRound className="size-4" />
            )}
            Update Password
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

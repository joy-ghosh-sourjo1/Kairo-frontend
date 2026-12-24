"use client";

import * as React from "react";
import { Camera, Loader2, Pencil, Trash2, UserPlus, X } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ActiveBadge } from "@/components/dashboard/status-badges";
import { DeleteConfirmDialog } from "@/components/dashboard/task-actions";
import { DashboardApi, type ApiTeamMember } from "@/lib/api/dashboardApi";
import { getErrorMessage } from "@/lib/apiClient";

const MEMBER_STATUS_ITEMS = [
  { value: "all", label: "Status: All" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
];

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "TM";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function MemberModal({
  trigger,
  member,
  onSuccess,
}: {
  trigger: React.ReactElement;
  member?: ApiTeamMember;
  onSuccess?: () => void;
}) {
  const isEdit = Boolean(member);
  const idPrefix = isEdit ? `edit-member-${member?.id}` : "add-member";

  const [open, setOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [name, setName] = React.useState(member?.name ?? "");
  const [email, setEmail] = React.useState(member?.email ?? "");
  const [phoneNumber, setPhoneNumber] = React.useState(
    member?.phone_number ?? ""
  );
  const [designation, setDesignation] = React.useState(
    member?.designation ?? ""
  );
  const [dept, setDept] = React.useState(member?.dept ?? "");
  const [photoFile, setPhotoFile] = React.useState<File | null>(null);
  const [photoUrl, setPhotoUrl] = React.useState(member?.photo_url ?? "");
  const [isActive, setIsActive] = React.useState(
    member ? member.is_active : true
  );

  React.useEffect(() => {
    if (!open) return;
    setName(member?.name ?? "");
    setEmail(member?.email ?? "");
    setPhoneNumber(member?.phone_number ?? "");
    setDesignation(member?.designation ?? "");
    setDept(member?.dept ?? "");
    setPhotoFile(null);
    setPhotoUrl(member?.photo_url ?? "");
    setIsActive(member ? member.is_active : true);
  }, [open, member]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoFile(file);
    setPhotoUrl(URL.createObjectURL(file));
    toast.info("Photo selected", { description: file.name });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName || !trimmedEmail) {
      toast.error("Name and email are required");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("name", trimmedName);
    formData.append("email", trimmedEmail);
    if (phoneNumber.trim()) {
      formData.append("phone_number", phoneNumber.trim());
    }
    if (designation.trim()) {
      formData.append("designation", designation.trim());
    }
    if (dept.trim()) {
      formData.append("dept", dept.trim());
    }
    formData.append("is_active", String(isActive));
    if (photoFile) {
      formData.append("photo", photoFile);
    }

    try {
      if (isEdit && member) {
        await DashboardApi.editMember(member.id, formData);
        toast.success("Member updated", {
          description: `Updated ${trimmedName}'s profile.`,
        });
      } else {
        await DashboardApi.addMember(formData);
        toast.success("Member added", {
          description: `${trimmedName} has been added to your team.`,
        });
      }
      setOpen(false);
      onSuccess?.();
    } catch (err) {
      const fallback = isEdit
        ? "Unable to update member"
        : "Unable to add member";
      toast.error(getErrorMessage(err, fallback));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={trigger} />
      <DialogContent
        showCloseButton={false}
        className="gap-0 overflow-hidden rounded-xl border border-border bg-card p-0 sm:max-w-md"
      >
        <DialogHeader className="flex flex-row items-start justify-between gap-2 border-b border-border px-6 py-4">
          <div className="flex flex-col gap-1">
            <DialogTitle className="font-sans text-base font-semibold normal-case tracking-normal">
              {isEdit ? "Edit Member" : "Add Member"}
            </DialogTitle>
            <DialogDescription className="text-[13px]">
              {isEdit
                ? "Update team member profile details and active status."
                : "Invite a teammate to assign and track tasks."}
            </DialogDescription>
          </div>
          <DialogClose
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                aria-label="Close modal"
                disabled={loading}
                className="rounded-md text-muted-foreground hover:text-foreground"
              />
            }
          >
            <X className="size-4" aria-hidden="true" />
          </DialogClose>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-4 p-6">
            {/* Circular Photo Upload */}
            <div className="flex items-center gap-4">
              <Label
                htmlFor={`${idPrefix}-photo`}
                className="relative flex size-16 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-dashed border-border bg-muted/60 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {photoUrl ? (
                  <Avatar className="size-16 after:border-0">
                    <AvatarImage src={photoUrl} alt={name || "Member photo"} />
                    <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
                      {getInitials(name)}
                    </AvatarFallback>
                  </Avatar>
                ) : (
                  <Camera className="size-5" aria-hidden="true" />
                )}
                <Input
                  id={`${idPrefix}-photo`}
                  type="file"
                  accept="image/*"
                  disabled={loading}
                  className="sr-only"
                  onChange={handlePhotoChange}
                />
              </Label>
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-medium text-foreground">
                  Profile Photo
                </span>
                <span className="text-[13px] text-muted-foreground">
                  PNG or JPG up to 2MB.
                </span>
              </div>
            </div>

            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor={`${idPrefix}-name`}
                className="text-xs font-medium normal-case tracking-normal text-foreground"
              >
                Name
                <span className="text-destructive" aria-hidden="true">
                  *
                </span>
              </Label>
              <Input
                id={`${idPrefix}-name`}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                disabled={loading}
                placeholder="e.g. Jordan Rivera"
                className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor={`${idPrefix}-email`}
                className="text-xs font-medium normal-case tracking-normal text-foreground"
              >
                Email
                <span className="text-destructive" aria-hidden="true">
                  *
                </span>
              </Label>
              <Input
                id={`${idPrefix}-email`}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
                placeholder="jordan@kairo.app"
                className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
              />
            </div>

            {/* Phone Number */}
            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor={`${idPrefix}-phone`}
                className="text-xs font-medium normal-case tracking-normal text-foreground"
              >
                Phone Number
              </Label>
              <Input
                id={`${idPrefix}-phone`}
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                disabled={loading}
                placeholder="+880 1XXX-XXXXXX"
                className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
              />
            </div>

            {/* Designation & Department */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor={`${idPrefix}-role`}
                  className="text-xs font-medium normal-case tracking-normal text-foreground"
                >
                  Designation
                </Label>
                <Input
                  id={`${idPrefix}-role`}
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                  disabled={loading}
                  placeholder="e.g. Product Designer"
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor={`${idPrefix}-department`}
                  className="text-xs font-medium normal-case tracking-normal text-foreground"
                >
                  Department
                </Label>
                <Input
                  id={`${idPrefix}-department`}
                  value={dept}
                  onChange={(e) => setDept(e.target.value)}
                  disabled={loading}
                  placeholder="e.g. Engineering, Marketing"
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
                />
              </div>
            </div>

            {/* Active Toggle */}
            <div className="flex items-center justify-between rounded-lg border border-border bg-background/60 px-3 py-2.5">
              <div className="flex flex-col gap-0.5">
                <Label
                  htmlFor={`${idPrefix}-active`}
                  className="text-xs font-medium normal-case tracking-normal text-foreground"
                >
                  Active Status
                </Label>
                <span className="text-xs text-muted-foreground">
                  Allow assigning tasks to this member.
                </span>
              </div>
              <Switch
                id={`${idPrefix}-active`}
                checked={isActive}
                onCheckedChange={setIsActive}
                disabled={loading}
                className="rounded-full [&_[data-slot=switch-thumb]]:rounded-full"
              />
            </div>
          </div>

          <DialogFooter className="border-t border-border bg-background/60 px-6 py-4">
            <DialogClose
              render={
                <Button
                  type="button"
                  variant="outline"
                  disabled={loading}
                  className="h-9 rounded-lg px-4 text-sm font-medium normal-case tracking-normal"
                />
              }
            >
              Cancel
            </DialogClose>
            <Button
              type="submit"
              disabled={loading}
              className="h-9 gap-2 rounded-lg px-4 text-sm font-medium normal-case tracking-normal"
            >
              {loading && (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              )}
              <span>
                {loading
                  ? isEdit
                    ? "Saving..."
                    : "Adding..."
                  : isEdit
                    ? "Save Changes"
                    : "Add Member"}
              </span>
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function TeamMembersPage() {
  const [members, setMembers] = React.useState<ApiTeamMember[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [statusFilter, setStatusFilter] = React.useState("all");

  const fetchMembers = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await DashboardApi.getAllMembers();
      setMembers(Array.isArray(res?.data) ? res.data : []);
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to load team members"));
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    void fetchMembers();
  }, [fetchMembers]);

  const filteredMembers = React.useMemo(() => {
    if (statusFilter === "active") {
      return members.filter((m) => m.is_active);
    }
    if (statusFilter === "inactive") {
      return members.filter((m) => !m.is_active);
    }
    return members;
  }, [members, statusFilter]);

  return (
    <div className="flex flex-col gap-4">
      {/* Header & Add Member CTA */}
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl font-semibold tracking-tight text-foreground">
              My Team Members
            </h1>
            <Badge
              variant="secondary"
              className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium normal-case tracking-normal tabular-nums"
            >
              {members.length} members
            </Badge>
          </div>
          <p className="text-[13px] text-muted-foreground">
            Manage your teammates. Active members appear in task assignee
            dropdowns.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Select
            items={MEMBER_STATUS_ITEMS}
            value={statusFilter}
            onValueChange={(value) => {
              if (value) setStatusFilter(value);
            }}
          >
            <SelectTrigger
              aria-label="Filter by status"
              className="h-9 w-36 rounded-lg border border-input bg-card px-3 text-[13px]"
            >
              <SelectValue placeholder="Status: All" />
            </SelectTrigger>
            <SelectContent className="rounded-lg border border-border">
              <SelectItem value="all" className="rounded-md text-sm">
                Status: All
              </SelectItem>
              <SelectItem value="active" className="rounded-md text-sm">
                Active
              </SelectItem>
              <SelectItem value="inactive" className="rounded-md text-sm">
                Inactive
              </SelectItem>
            </SelectContent>
          </Select>

          <MemberModal
            onSuccess={fetchMembers}
            trigger={
              <Button className="h-9 gap-2 rounded-lg px-4 text-sm font-medium normal-case tracking-normal shadow-xs">
                <UserPlus className="size-4" aria-hidden="true" />
                Add Member
              </Button>
            }
          />
        </div>
      </section>

      {/* Team Members Table */}
      <Card className="rounded-xl border border-border bg-card py-0 shadow-none ring-0">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow className="hover:bg-transparent">
              <TableHead className="h-11 w-16 px-4 text-xs font-medium normal-case tracking-normal">
                Sr No
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-medium normal-case tracking-normal">
                Name
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-medium normal-case tracking-normal">
                Email
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-medium normal-case tracking-normal">
                Phone
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-medium normal-case tracking-normal">
                Department &amp; Role
              </TableHead>
              <TableHead className="h-11 w-28 px-4 text-xs font-medium normal-case tracking-normal">
                Status
              </TableHead>
              <TableHead className="h-11 w-28 px-4 text-right text-xs font-medium normal-case tracking-normal">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="h-32 px-4 text-center text-sm text-muted-foreground"
                >
                  <span className="inline-flex items-center gap-2">
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    Loading team members...
                  </span>
                </TableCell>
              </TableRow>
            ) : filteredMembers.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="h-32 px-4 text-center text-sm text-muted-foreground"
                >
                  No team members found.
                </TableCell>
              </TableRow>
            ) : (
              filteredMembers.map((member, index) => (
                <TableRow key={member.id}>
                  <TableCell className="px-4 py-3.5 font-mono text-xs text-muted-foreground tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </TableCell>
                  <TableCell className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <Avatar className="size-8 after:border-0">
                        {member.photo_url ? (
                          <AvatarImage
                            src={member.photo_url}
                            alt={member.name}
                          />
                        ) : null}
                        <AvatarFallback className="bg-primary/10 text-[11px] font-medium text-primary">
                          {getInitials(member.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground">
                          {member.name}
                        </span>
                        {member.is_primary ? (
                          <Badge
                            variant="secondary"
                            className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium normal-case tracking-normal text-primary"
                          >
                            Primary
                          </Badge>
                        ) : null}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="px-4 py-3.5 text-[13px] text-muted-foreground">
                    {member.email}
                  </TableCell>
                  <TableCell className="px-4 py-3.5 text-[13px] text-muted-foreground tabular-nums">
                    {member.phone_number || "—"}
                  </TableCell>
                  <TableCell className="px-4 py-3.5">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[13px] font-medium capitalize text-foreground">
                        {member.dept || "—"}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {member.designation || "—"}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="px-4 py-3.5">
                    <ActiveBadge isActive={member.is_active} />
                  </TableCell>
                  <TableCell className="px-4 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <MemberModal
                        member={member}
                        onSuccess={fetchMembers}
                        trigger={
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-xs"
                            aria-label={`Edit ${member.name}`}
                            className="rounded-md text-muted-foreground hover:text-foreground"
                          >
                            <Pencil className="size-4" aria-hidden="true" />
                          </Button>
                        }
                      />
                      <DeleteConfirmDialog
                        title="Remove team member?"
                        description={`Are you sure you want to remove ${member.name} from your team? This action cannot be undone.`}
                        confirmLabel="Remove Member"
                        toastMessage={`Removed ${member.name} from team`}
                        trigger={
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-xs"
                            aria-label={`Remove ${member.name}`}
                            className="rounded-md text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                          >
                            <Trash2 className="size-4" aria-hidden="true" />
                          </Button>
                        }
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

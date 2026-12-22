"use client";

import * as React from "react";
import { Camera, Pencil, Trash2, UserPlus, X } from "lucide-react";
import { toast } from "sonner";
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
import { TEAM_MEMBERS, type TeamMember } from "@/components/dashboard/data";
import {
  ActiveBadge,
  MemberAvatar,
} from "@/components/dashboard/status-badges";
import { DeleteConfirmDialog } from "@/components/dashboard/task-actions";

const DEPARTMENTS = ["Development", "Marketing", "Deployment / Support"];
const DEPARTMENT_ITEMS = DEPARTMENTS.map((dept) => ({
  value: dept,
  label: dept,
}));
const MEMBER_STATUS_ITEMS = [
  { value: "all", label: "Status: All" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
];

function MemberModal({
  trigger,
  member,
}: {
  trigger: React.ReactElement;
  member?: TeamMember;
}) {
  const isEdit = Boolean(member);
  const idPrefix = isEdit ? `edit-member-${member?.id}` : "add-member";

  return (
    <Dialog>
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
                className="rounded-md text-muted-foreground hover:text-foreground"
              />
            }
          >
            <X className="size-4" aria-hidden="true" />
          </DialogClose>
        </DialogHeader>

        <div className="flex flex-col gap-4 p-6">
          {/* Circular Photo Upload */}
          <div className="flex items-center gap-4">
            <Label
              htmlFor={`${idPrefix}-photo`}
              className="relative flex size-16 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-dashed border-border bg-muted/60 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Camera className="size-5" aria-hidden="true" />
              <Input
                id={`${idPrefix}-photo`}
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
              defaultValue={member?.name ?? ""}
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
              defaultValue={member?.email ?? ""}
              placeholder="jordan@kairo.app"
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
                defaultValue={member?.designation ?? ""}
                placeholder="e.g. Product Designer"
                className="h-9 rounded-lg border border-input bg-background px-3 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="text-xs font-medium normal-case tracking-normal text-foreground">
                Department
              </Label>
              <Select
                items={DEPARTMENT_ITEMS}
                defaultValue={member?.department ?? DEPARTMENTS[0]}
              >
                <SelectTrigger className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm">
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent className="rounded-lg border border-border">
                  {DEPARTMENTS.map((dept) => (
                    <SelectItem
                      key={dept}
                      value={dept}
                      className="rounded-md text-sm"
                    >
                      {dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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
              defaultChecked={member ? member.isActive : true}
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
                className="h-9 rounded-lg px-4 text-sm font-medium normal-case tracking-normal"
              />
            }
          >
            Cancel
          </DialogClose>
          <DialogClose
            render={
              <Button
                type="button"
                onClick={() =>
                  toast.success(
                    isEdit ? "Member updated" : "Member added",
                    {
                      description: isEdit
                        ? `Updated ${member?.name}'s profile.`
                        : "Team member is ready to be connected to the API.",
                    }
                  )
                }
                className="h-9 rounded-lg px-4 text-sm font-medium normal-case tracking-normal"
              />
            }
          >
            {isEdit ? "Save Changes" : "Add Member"}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function TeamMembersPage() {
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
              {TEAM_MEMBERS.length} members
            </Badge>
          </div>
          <p className="text-[13px] text-muted-foreground">
            Manage your teammates. Active members appear in task assignee
            dropdowns.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Select items={MEMBER_STATUS_ITEMS} defaultValue="all">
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
              <TableHead className="h-11 w-20 px-4 text-xs font-medium normal-case tracking-normal">
                Sr No
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-medium normal-case tracking-normal">
                Name
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-medium normal-case tracking-normal">
                Email
              </TableHead>
              <TableHead className="h-11 w-32 px-4 text-xs font-medium normal-case tracking-normal">
                Is Active
              </TableHead>
              <TableHead className="h-11 w-36 px-4 text-xs font-medium normal-case tracking-normal">
                Created At
              </TableHead>
              <TableHead className="h-11 w-32 px-4 text-right text-xs font-medium normal-case tracking-normal">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {TEAM_MEMBERS.map((member) => (
              <TableRow key={member.id}>
                <TableCell className="px-4 py-3.5 font-mono text-xs text-muted-foreground tabular-nums">
                  {member.srNo}
                </TableCell>
                <TableCell className="px-4 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <MemberAvatar member={member} size="default" />
                    <span className="font-medium text-foreground">
                      {member.name}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="px-4 py-3.5 text-[13px] text-muted-foreground">
                  {member.email}
                </TableCell>
                <TableCell className="px-4 py-3.5">
                  <ActiveBadge isActive={member.isActive} />
                </TableCell>
                <TableCell className="px-4 py-3.5 text-[13px] text-muted-foreground tabular-nums">
                  {member.createdAt}
                </TableCell>
                <TableCell className="px-4 py-3.5 text-right">
                  <div className="inline-flex items-center gap-1">
                    <MemberModal
                      member={member}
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
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

"use client";

import * as React from "react";
import {
  Mail,
  MoreHorizontal,
  Pencil,
  Phone,
  Users,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ActiveBadge } from "@/components/dashboard/status-badges";
import type { ApiTeamMember } from "@/lib/api/dashboardApi";
import { EditMember } from "./edit-member";

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "TM";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

interface MemberActionsMenuProps {
  member: ApiTeamMember;
  onEdit: (member: ApiTeamMember) => void;
}

function MemberActionsMenu({ member, onEdit }: MemberActionsMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={`Actions for ${member.name}`}
            className="text-muted-foreground hover:text-foreground"
          >
            <MoreHorizontal className="size-4" />
          </Button>
        }
      />
      <DropdownMenuContent
        align="end"
        className="w-40 rounded-xl border border-border"
      >
        <DropdownMenuItem
          className="rounded-md text-xs normal-case tracking-normal"
          onClick={() => onEdit(member)}
        >
          <Pencil className="size-3.5" aria-hidden="true" />
          Edit Member
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

interface TeamMemberTableProps {
  members?: ApiTeamMember[];
  loading: boolean;
  onEditSubmit?: (member: ApiTeamMember, payload: FormData) => void;
}

export function TeamMemberTable({
  members = [],
  loading,
  onEditSubmit,
}: TeamMemberTableProps) {
  const [editingMember, setEditingMember] =
    React.useState<ApiTeamMember | null>(null);

  return (
    <>
      <Card className="overflow-hidden rounded-xl border border-border bg-card py-0 shadow-none ring-0">
        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow className="border-b border-border hover:bg-transparent">
                <TableHead className="h-11 w-16 px-4 text-xs font-medium normal-case tracking-normal text-muted-foreground">
                  No.
                </TableHead>
                <TableHead className="h-11 px-4 text-xs font-medium normal-case tracking-normal text-muted-foreground">
                  Name
                </TableHead>
                <TableHead className="h-11 px-4 text-xs font-medium normal-case tracking-normal text-muted-foreground">
                  Email
                </TableHead>
                <TableHead className="h-11 px-4 text-xs font-medium normal-case tracking-normal text-muted-foreground">
                  Phone
                </TableHead>
                <TableHead className="h-11 px-4 text-xs font-medium normal-case tracking-normal text-muted-foreground">
                  Department &amp; Role
                </TableHead>
                <TableHead className="h-11 w-28 px-4 text-xs font-medium normal-case tracking-normal text-muted-foreground">
                  Status
                </TableHead>
                <TableHead className="h-11 w-20 px-4 text-right text-xs font-medium normal-case tracking-normal text-muted-foreground">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-border">
              {loading ? (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="h-36 px-4 text-center text-sm text-muted-foreground"
                  >
                    Loading team members...
                  </TableCell>
                </TableRow>
              ) : members.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="h-40 px-4 text-center">
                    <div className="flex flex-col items-center justify-center gap-1.5">
                      <Users className="size-6 text-muted-foreground/60" />
                      <p className="text-sm font-medium text-foreground">
                        No team members yet
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Click &ldquo;Add Member&rdquo; to invite your first
                        teammate.
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                members.map((member, index) => (
                  <TableRow
                    key={member.id}
                    className="transition-colors hover:bg-muted/40"
                  >
                    <TableCell className="px-4 py-3.5 font-mono text-xs text-muted-foreground tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </TableCell>
                    <TableCell className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <Avatar className="size-9 after:border-0">
                          {member.photo_url ? (
                            <AvatarImage
                              src={member.photo_url}
                              alt={member.name}
                            />
                          ) : null}
                          <AvatarFallback className="bg-primary/10 text-xs font-medium text-primary">
                            {getInitials(member.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-foreground">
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
                      <MemberActionsMenu
                        member={member}
                        onEdit={setEditingMember}
                      />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Mobile Card List */}
        <div className="divide-y divide-border md:hidden">
          {loading ? (
            <div className="px-4 py-12 text-center text-sm text-muted-foreground">
              Loading team members...
            </div>
          ) : members.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-1.5 px-4 py-12 text-center">
              <Users className="size-6 text-muted-foreground/60" />
              <p className="text-sm font-medium text-foreground">
                No team members yet
              </p>
              <p className="text-xs text-muted-foreground">
                Tap &ldquo;Add Member&rdquo; to invite your first teammate.
              </p>
            </div>
          ) : (
            members.map((member, index) => (
              <div key={member.id} className="flex flex-col gap-3 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar className="size-9 shrink-0 after:border-0">
                      {member.photo_url ? (
                        <AvatarImage
                          src={member.photo_url}
                          alt={member.name}
                        />
                      ) : null}
                      <AvatarFallback className="bg-primary/10 text-xs font-medium text-primary">
                        {getInitials(member.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="truncate text-sm font-medium text-foreground">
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
                      <p className="truncate text-xs text-muted-foreground">
                        <span className="font-mono tabular-nums">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {" · "}
                        <span className="capitalize">
                          {member.dept || "No department"}
                        </span>
                        {member.designation ? ` · ${member.designation}` : ""}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <ActiveBadge isActive={member.is_active} />
                    <MemberActionsMenu
                      member={member}
                      onEdit={setEditingMember}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pl-12 text-xs text-muted-foreground">
                  <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
                    <Mail className="size-3.5 shrink-0" />
                    <span className="truncate">{member.email}</span>
                  </span>
                  {member.phone_number ? (
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Phone className="size-3.5 shrink-0" />
                      {member.phone_number}
                    </span>
                  ) : null}
                </div>
              </div>
            ))
          )}
        </div>
      </Card>

      <EditMember
        member={editingMember}
        open={Boolean(editingMember)}
        onOpenChange={(open) => {
          if (!open) {
            setEditingMember(null);
          }
        }}
        onSubmit={onEditSubmit}
      />
    </>
  );
}

import { cn } from "cn";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { Priority, TaskStatus, TeamMember } from "./data";

const PRIORITY_STYLES: Record<Priority, { pill: string; dot: string }> = {
  High: {
    pill: "bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300",
    dot: "bg-red-600 dark:bg-red-400",
  },
  Medium: {
    pill: "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
    dot: "bg-amber-600 dark:bg-amber-400",
  },
  Low: {
    pill: "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300",
    dot: "bg-blue-600 dark:bg-blue-400",
  },
};

const STATUS_STYLES: Record<TaskStatus, string> = {
  "To Do": "bg-muted text-muted-foreground",
  "In Progress": "bg-primary/10 text-primary",
  Done: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
  Overdue: "bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300",
};

export function PriorityBadge({ priority }: { priority: Priority }) {
  const style = PRIORITY_STYLES[priority];
  return (
    <Badge
      className={cn(
        "rounded-full px-2.5 py-0.5 text-xs font-medium normal-case tracking-normal",
        style.pill
      )}
    >
      <span className={cn("size-1.5 rounded-full", style.dot)} />
      {priority}
    </Badge>
  );
}

export function StatusBadge({ status }: { status: TaskStatus }) {
  return (
    <Badge
      className={cn(
        "rounded-full px-2.5 py-0.5 text-xs font-medium normal-case tracking-normal",
        STATUS_STYLES[status]
      )}
    >
      {status}
    </Badge>
  );
}

export function ActiveBadge({ isActive }: { isActive: boolean }) {
  return (
    <Badge
      className={cn(
        "rounded-full px-2.5 py-0.5 text-xs font-medium normal-case tracking-normal",
        isActive
          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
          : "bg-muted text-muted-foreground"
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          isActive ? "bg-emerald-600 dark:bg-emerald-400" : "bg-muted-foreground"
        )}
      />
      {isActive ? "Active" : "Inactive"}
    </Badge>
  );
}

export function MemberAvatar({
  member,
  size = "sm",
  className,
}: {
  member: Pick<TeamMember, "initials" | "avatarClass">;
  size?: "sm" | "default" | "lg";
  className?: string;
}) {
  return (
    <Avatar size={size} className={cn("after:border-0", className)}>
      <AvatarFallback
        className={cn("text-[11px] font-medium", member.avatarClass)}
      >
        {member.initials}
      </AvatarFallback>
    </Avatar>
  );
}

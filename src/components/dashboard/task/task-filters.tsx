"use client";

import { Search } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { TeamTaskPriority } from "@/lib/api/dashboardApi";

export type FilterPriority = "all" | TeamTaskPriority;

const PRIORITY_FILTERS: { label: string; value: FilterPriority }[] = [
  { label: "Priority: All", value: "all" },
  { label: "High", value: "high" },
  { label: "Medium", value: "medium" },
  { label: "Low", value: "low" },
];

interface TaskFiltersBarProps<TStatus extends string> {
  search: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  priority: FilterPriority;
  onPriorityChange: (value: FilterPriority) => void;
  status: TStatus;
  onStatusChange: (value: TStatus) => void;
  statusOptions: { label: string; value: TStatus }[];
}

export function TaskFiltersBar<TStatus extends string>({
  search,
  onSearchChange,
  searchPlaceholder = "Search tasks...",
  priority,
  onPriorityChange,
  status,
  onStatusChange,
  statusOptions,
}: TaskFiltersBarProps<TStatus>) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      {/* Search + Priority */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative w-full sm:flex-1 lg:w-64 lg:flex-none">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="h-9 rounded-lg border border-input bg-background pl-9 pr-3 text-[13px] focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
          />
        </div>

        <Select
          items={PRIORITY_FILTERS}
          value={priority}
          onValueChange={(value) => {
            if (value) onPriorityChange(value as FilterPriority);
          }}
        >
          <SelectTrigger
            aria-label="Filter by Priority"
            className="h-9 w-full rounded-lg border border-input bg-background px-3 text-[13px] sm:w-36"
          >
            <SelectValue>
              {(value: FilterPriority | null) =>
                PRIORITY_FILTERS.find((item) => item.value === value)?.label ??
                "Priority: All"
              }
            </SelectValue>
          </SelectTrigger>
          <SelectContent className="rounded-lg border border-border">
            {PRIORITY_FILTERS.map((item) => (
              <SelectItem
                key={item.value}
                value={item.value}
                className="rounded-md text-sm"
              >
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Status tabs */}
      <div
        role="tablist"
        aria-label="Filter by status"
        className="grid w-full grid-cols-2 gap-1 rounded-lg border border-border bg-muted/40 p-1 min-[420px]:grid-cols-4 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-1.5"
      >
        {statusOptions.map(({ label, value }) => (
          <Button
            key={value}
            type="button"
            role="tab"
            aria-selected={status === value}
            variant="ghost"
            size="sm"
            onClick={() => onStatusChange(value)}
            className={cn(
              "h-7 w-full rounded-md px-2.5 text-xs font-medium transition-colors sm:w-auto sm:px-3",
              status === value
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {label}
          </Button>
        ))}
      </div>
    </div>
  );
}

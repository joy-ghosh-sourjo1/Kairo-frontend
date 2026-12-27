export type Priority = "High" | "Medium" | "Low";
export type TaskStatus = "To Do" | "In Progress" | "Done" | "Overdue";
export type DueScope = "today" | "week" | "overdue";
export type TaskScope = "assigned" | "created";

export interface TeamMember {
  id: string;
  uuid?: string;
  srNo: string;
  name: string;
  initials: string;
  email: string;
  phoneNumber?: string;
  photoUrl?: string;
  designation: string;
  department: string;
  isActive: boolean;
  hasDashboardAccess?: boolean;
  createdAt: string;
  completion: number;
  avatarClass: string;
}

export interface TaskItem {
  id: string;
  no: string;
  title: string;
  description: string;
  assignee: TeamMember;
  assignedBy: TeamMember;
  priority: Priority;
  status: TaskStatus;
  createdAt: string;
  dueDate: string;
  dueShort: string;
  dueScope: DueScope;
  taskScope: TaskScope;
}

export interface ReminderItem {
  id: string;
  title: string;
  time: string;
  urgent?: boolean;
}

export interface ActivityItem {
  id: string;
  type: "done" | "assigned" | "reminder" | "overdue";
  actor: string;
  detail: string;
  target: string;
  time: string;
}

export const CURRENT_USER: TeamMember = {
  id: "elena",
  uuid: "550e8400-e29b-41d4-a716-446655440000",
  srNo: "01",
  name: "Elena Lin",
  initials: "EL",
  email: "elena@3ssoftech.com",
  phoneNumber: "+880 1711-000000",
  photoUrl: "",
  designation: "Engineering Lead",
  department: "Development",
  isActive: true,
  hasDashboardAccess: true,
  createdAt: "Nov 12, 2026",
  completion: 82,
  avatarClass: "bg-primary/10 text-primary",
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "marcus",
    srNo: "01",
    name: "Marcus Chen",
    initials: "MC",
    email: "marcus@3ssoftech.com",
    designation: "Staff Backend Engineer",
    department: "Development",
    isActive: true,
    createdAt: "Nov 18, 2026",
    completion: 68,
    avatarClass: "bg-primary/10 text-primary",
  },
  {
    id: "rahim",
    srNo: "02",
    name: "Rahim Hasan",
    initials: "RH",
    email: "rahim@3ssoftech.com",
    designation: "Growth Lead",
    department: "Marketing",
    isActive: true,
    createdAt: "Nov 24, 2026",
    completion: 85,
    avatarClass: "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300",
  },
  {
    id: "karim",
    srNo: "03",
    name: "Karim Rahman",
    initials: "KR",
    email: "karim@3ssoftech.com",
    designation: "Frontend Engineer",
    department: "Development",
    isActive: true,
    createdAt: "Dec 02, 2026",
    completion: 72,
    avatarClass:
      "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
  },
  {
    id: "sofia",
    srNo: "04",
    name: "Sofia Patel",
    initials: "SP",
    email: "sofia@3ssoftech.com",
    designation: "Site Reliability Lead",
    department: "Deployment / Support",
    isActive: false,
    createdAt: "Dec 06, 2026",
    completion: 90,
    avatarClass: "bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300",
  },
];

const [marcus, rahim, karim, sofia] = TEAM_MEMBERS;

export const TEAM_TASKS: TaskItem[] = [
  {
    id: "task-01",
    no: "01",
    title: "Audit Q4 API rate limits",
    description:
      "Review gateway throttling rules for enterprise webhook endpoints before traffic spike.",
    assignee: marcus,
    assignedBy: CURRENT_USER,
    priority: "High",
    status: "In Progress",
    createdAt: "Dec 12, 2026",
    dueDate: "Dec 18, 2026",
    dueShort: "Dec 18",
    dueScope: "today",
    taskScope: "assigned",
  },
  {
    id: "task-02",
    no: "02",
    title: "Finalize SSO SAML metadata",
    description:
      "Update Okta identity provider certificate and verify staging login redirect URIs.",
    assignee: sofia,
    assignedBy: CURRENT_USER,
    priority: "High",
    status: "Overdue",
    createdAt: "Dec 10, 2026",
    dueDate: "Dec 15, 2026",
    dueShort: "Dec 15",
    dueScope: "overdue",
    taskScope: "created",
  },
  {
    id: "task-03",
    no: "03",
    title: "Publish release notes v2.4",
    description:
      "Coordinate with product marketing on release summary and migration notes.",
    assignee: rahim,
    assignedBy: sofia,
    priority: "Medium",
    status: "To Do",
    createdAt: "Dec 11, 2026",
    dueDate: "Dec 18, 2026",
    dueShort: "Dec 18",
    dueScope: "today",
    taskScope: "assigned",
  },
  {
    id: "task-04",
    no: "04",
    title: "Migrate billing webhooks to v3",
    description:
      "Verify idempotency keys and retry backoff intervals on invoice.paid events.",
    assignee: karim,
    assignedBy: sofia,
    priority: "Low",
    status: "Done",
    createdAt: "Dec 14, 2026",
    dueDate: "Dec 21, 2026",
    dueShort: "Dec 21",
    dueScope: "week",
    taskScope: "created",
  },
];

export const MY_TASKS: TaskItem[] = [
  {
    id: "my-01",
    no: "01",
    title: "Migrate billing webhooks to v3",
    description:
      "Verify idempotency keys and retry backoff intervals on invoice.paid events.",
    assignee: CURRENT_USER,
    assignedBy: sofia,
    priority: "Medium",
    status: "To Do",
    createdAt: "Dec 14, 2026",
    dueDate: "Dec 22, 2026",
    dueShort: "Dec 22",
    dueScope: "week",
    taskScope: "assigned",
  },
  {
    id: "my-02",
    no: "02",
    title: "Draft 2027 engineering roadmap",
    description:
      "Outline Q1 reliability milestones and staffing requests for leadership review.",
    assignee: CURRENT_USER,
    assignedBy: CURRENT_USER,
    priority: "High",
    status: "In Progress",
    createdAt: "Dec 12, 2026",
    dueDate: "Dec 19, 2026",
    dueShort: "Dec 19",
    dueScope: "week",
    taskScope: "created",
  },
  {
    id: "my-03",
    no: "03",
    title: "Approve design system v2 tokens",
    description:
      "Sign off on dark mode contrast ratios and semantic status pill definitions.",
    assignee: CURRENT_USER,
    assignedBy: karim,
    priority: "Low",
    status: "Done",
    createdAt: "Dec 09, 2026",
    dueDate: "Dec 16, 2026",
    dueShort: "Dec 16",
    dueScope: "week",
    taskScope: "assigned",
  },
  {
    id: "my-04",
    no: "04",
    title: "Submit vendor renewal PO",
    description:
      "Upload signed MSA PDF to procurement portal before annual billing cutoff.",
    assignee: CURRENT_USER,
    assignedBy: CURRENT_USER,
    priority: "High",
    status: "Overdue",
    createdAt: "Dec 07, 2026",
    dueDate: "Dec 14, 2026",
    dueShort: "Dec 14",
    dueScope: "overdue",
    taskScope: "created",
  },
];

export const REMINDERS: ReminderItem[] = [
  {
    id: "rem-1",
    title: "Audit Q4 API rate limits",
    time: "Today, 2:00 PM",
    urgent: true,
  },
  {
    id: "rem-2",
    title: "Submit vendor renewal PO",
    time: "Tomorrow, 9:00 AM",
  },
  {
    id: "rem-3",
    title: "Weekly deployment sync",
    time: "Mon, Dec 21 · 10:30 AM",
  },
];

export const RECENT_ACTIVITY: ActivityItem[] = [
  {
    id: "act-1",
    type: "done",
    actor: "Rahim",
    detail: "completed",
    target: "Landing page update",
    time: "12m ago",
  },
  {
    id: "act-2",
    type: "assigned",
    actor: "New task",
    detail: "assigned to Karim:",
    target: "Migrate billing webhooks to v3",
    time: "1h ago",
  },
  {
    id: "act-3",
    type: "reminder",
    actor: "Elena",
    detail: "set a reminder for",
    target: "Audit Q4 API rate limits",
    time: "3h ago",
  },
  {
    id: "act-4",
    type: "overdue",
    actor: "Finalize SSO SAML metadata",
    detail: "marked as",
    target: "Overdue",
    time: "Yesterday",
  },
];

export const DEPARTMENT_GROUPS = [
  { name: "Marketing", members: [rahim] },
  { name: "Development", members: [marcus, karim] },
  { name: "Deployment / Support", members: [sofia] },
];

export const HOME_STATS = [
  {
    label: "Total Tasks",
    value: "48",
    note: "+3 this week",
    tone: "default" as const,
  },
  {
    label: "In Progress",
    value: "16",
    note: "4 due today",
    tone: "primary" as const,
  },
  {
    label: "Completed",
    value: "27",
    note: "+5 this week",
    tone: "success" as const,
  },
  {
    label: "Overdue",
    value: "5",
    note: "Needs attention",
    tone: "danger" as const,
  },
];

export const PROGRESS_BREAKDOWN = [
  { label: "Done", count: 27, dotClass: "bg-emerald-600 dark:bg-emerald-500" },
  { label: "In Progress", count: 16, dotClass: "bg-primary" },
  { label: "To Do", count: 5, dotClass: "bg-muted-foreground/60" },
];

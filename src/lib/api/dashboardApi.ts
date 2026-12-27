import api from "../apiClient";

export type ApiTeamMember = {
  id: string;
  name: string;
  email: string;
  phone_number?: string | null;
  dept?: string | null;
  designation?: string | null;
  is_active: boolean;
  photo_url?: string | null;
  is_primary?: boolean;
};

export type ApiTask = {
  id: string;
  title: string;
  description?: string | null;
  status: "pending" | "in-progress" | "completed";
  priority?: "low" | "medium" | "high";
  assigned_to?: string | null;
  assigned_to_name?: string | null;
  reminder_date?: string | null;
  due_date?: string | null;
  created_at: string;
  updated_at: string;
};

export type TeamTaskPriority = "low" | "medium" | "high";
export type TeamTaskStatus = "pending" | "completed" | "cancelled";

export type ApiTeamTask = {
  assignment_id: string;
  task_id: string;
  title: string;
  description?: string | null;
  priority: TeamTaskPriority;
  due_date?: string | null;
  created_at: string;
  assignee_id: string;
  assignee_name: string;
  photo_url?: string | null;
  photo?: string | null;
  status: TeamTaskStatus;
};

export type ApiMyTask = {
  assignment_id: string;
  task_id: string;
  title: string;
  description?: string | null;
  priority: TeamTaskPriority;
  due_date?: string | null;
  created_at: string;
  assigner_id: string;
  assigner_name: string;
  photo_url?: string | null;
  photo?: string | null;
  status: "pending" | "completed" | "cancelled";
};

export type CreateTeamTaskPayload = {
  title: string;
  description?: string;
  priority: TeamTaskPriority;
  dueDate: string | null;
  assigneeIds: string[];
};

export type UpdateTaskPayload = {
  title: string;
  description: string;
  priority: TeamTaskPriority;
  dueDate: string | null;
};

export const DashboardApi = {
  allMembers: async () => {
    return await api
      .get("/api/v1/dashboard/all-members")
      .then((res) => res.data);
  },
  addMember: async (payload: FormData) => {
    return await api
      .post("/api/v1/dashboard/add-member", payload)
      .then((res) => res.data);
  },
  editMember: async (managerId: string, payload: unknown) => {
    return await api
      .patch(`/api/v1/dashboard/edit-member/${managerId}`, payload)
      .then((res) => res.data);
  },


  // My Tasks API
  myTasks: async () => {
    return await api
      .get("/api/v1/dashboard/tasks/my-tasks")
      .then((res) => res.data);
  },

  // Team Task APIs (placeholder endpoints — update URLs to match backend routes)
  allTeamTasks: async () => {
    return await api
      .get("/api/v1/dashboard/tasks/team-tasks")
      .then((res) => res.data);
  },
  addTeamTask: async (payload: CreateTeamTaskPayload) => {
    return await api
      .post("/api/v1/dashboard/tasks/create", payload)
      .then((res) => res.data);
  },
  
  editTask: async (taskId: string, payload: UpdateTaskPayload) => {
    return await api
      .patch(`/api/v1/dashboard/tasks/${taskId}`, payload)
      .then((res) => res.data);
  },
  deleteTask: async (taskId: string) => {
    return await api
      .delete(`/api/v1/dashboard/tasks/${taskId}`)
      .then((res) => res.data);
  },
};

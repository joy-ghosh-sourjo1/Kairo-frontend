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

export const DashboardApi = {
  getAllMembers: async () => {
    return await api
      .get<{
        success: boolean;
        messge?: string;
        message?: string;
        data: ApiTeamMember[];
      }>("/api/v1/dashboard/all-members")
      .then((res) => res.data);
  },
  addMember: async (payload: FormData) => {
    return await api
      .post("/api/v1/dashboard/add-member", payload)
      .then((res) => res.data);
  },
  editMember: async (memberId: string, payload: FormData) => {
    return await api
      .patch(`/api/v1/team-members/edit-member/${memberId}`, payload)
      .then((res) => res.data);
  },
};

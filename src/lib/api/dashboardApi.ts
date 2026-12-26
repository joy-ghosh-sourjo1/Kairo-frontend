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
  allMembers: async () => {
    return await api
      .get("/api/v1/dashboard/all-members")
      .then((res) => res.data);
  },
  addMember : async (payload: any) =>{
    return await api.post("/api/v1/dashboard/add-member", payload)
    .then((res) => res.data);
  },
  editMember: async (managerId: string, payload: unknown) => {
    return await api
      .patch(`/api/v1/dashboard/edit-member/${managerId}`, payload)
      .then((res) => res.data);
  },
};

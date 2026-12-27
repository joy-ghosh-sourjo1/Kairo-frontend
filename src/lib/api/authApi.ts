import api from "../apiClient"
export type UserRepoTp = {
    name: string,
    email: string,
    phone_number?: string,
    dept?: string,
    password: string,
}

export type UpdateProfilePayload = {
  name: string;
  phone_number?: string;
  dept?: string;
  designation?: string;
};

export type ChangePasswordPayload = {
  current_password: string;
  new_password: string;
  confirm_password: string;
};

export const AuthApi = {
    login: async (payload: { email: string, password: string }) => {
        return await api.post("/api/v1/auth/login", payload).then(res => res.data)
    },
    register: async (payload: UserRepoTp) => {
        return await api.post("/api/v1/auth/register", payload).then(res => res.data)
    },
    getMe: async () => {
        return await api.get("/api/v1/auth/get-me").then(res => res.data);
    },
    logout: async () => {
        return await api.post("/api/v1/auth/logout").then(res => res.data);
    },
    updateProfile: async (payload: UpdateProfilePayload) => {
        return await api.patch("/api/v1/auth/update-profile", payload).then(res => res.data);
    },
    changePassword: async (payload: ChangePasswordPayload) => {
        return await api.patch("/api/v1/auth/change-password", payload).then(res => res.data);
    },
}
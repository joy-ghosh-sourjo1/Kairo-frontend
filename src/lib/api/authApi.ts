import api from "../apiClient"
export type UserRepoTp = {
    name: string,
    email: string,
    password: string,
    phone?: string,
    photo_url?: string | null,
    dept?: string,
}



const LOGOUT_ENDPOINT: string | null = null;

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
    }
}
import api from "../apiClient";

export const UploadApi = {
  uploadPhoto: async (file: File) => {
    const formData = new FormData();
    formData.append("photo", file);
    return await api.post("/api/v1/uploads/profile-photo", formData).then(res => res.data);
  },
};
import axios from 'axios';

const api = axios.create({
  baseURL: "https://kairo-backend-ejo3.onrender.com/",
  withCredentials: true,
});


export function getErrorMessage(err: unknown, fallback = "Something went wrong"): string {
  if (typeof err === "object" && err !== null && "response" in err) {
    const response = (err as any).response;
    return response?.data?.message || fallback;
  }
  return fallback;
}

export default api
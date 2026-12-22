"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { AuthApi } from "@/lib/api/authApi";
import { getErrorMessage } from "../apiClient";
import { usePathname, useRouter } from "next/navigation";


type User = {
  id: string;
  name: string;
  email: string;
  photo_url: string
} | null;

type AuthContextType = {
  user: User;
  loading: boolean;
  refetchUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  refetchUser: async () => { },
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<User>(null);
  const [loading, setLoading] = useState(true);

  async function fetchUser() {
    try {
      const data = await AuthApi.getMe();
      setUser(data?.data ?? null);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUser();
  }, []);
  useEffect(() => {
    if (loading) return;
    const publicRoutes = ["/", "/auth/login", "/auth/register"];
    if (user && publicRoutes.includes(pathname)) {
      router.replace("/dashboard");
    }
  }, [user, loading, pathname, router]);

  return (
    <AuthContext.Provider value={{ user, loading, refetchUser: fetchUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
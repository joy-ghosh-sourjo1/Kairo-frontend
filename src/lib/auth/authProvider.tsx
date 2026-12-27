"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { AuthApi } from "@/lib/api/authApi";
import { getErrorMessage } from "../apiClient";
import { usePathname, useRouter } from "next/navigation";


type User = {
  id: string;
  name: string;
  email: string;
  photo_url: string | null;
  phone_number?: string | null;
  dept?: string | null;
  designation?: string | null;
  is_active?: boolean;
  created_at?: string;
} | null;

type AuthContextType = {
  user: User;
  loading: boolean;
  refeUserData: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  refeUserData: async () => { },
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<User>(null);
  const [loading, setLoading] = useState(true);

  async function refeUserData() {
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
    refeUserData();
  }, []);
  useEffect(() => {
    if (loading) return;
    const publicRoutes = ["/", "/auth/login", "/auth/register"];
    if (user && publicRoutes.includes(pathname)) {
      router.replace("/dashboard");
    }
  }, [user, loading, pathname, router]);

  return (
    <AuthContext.Provider value={{ user, loading, refeUserData: refeUserData }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

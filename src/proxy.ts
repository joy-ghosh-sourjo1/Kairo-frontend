import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PROTECTED_PREFIXES = [
  "/dashboard",
  "/my-tasks",
  "/team-members",
  "/team-tasks",
  "/profile",
];

const SESSION_COOKIE_NAMES = [
  process.env.SESSION_COOKIE_NAME,
  "session_id",
  "sessionId",
  "session",
  "connect.sid",
  "access_token",
  "token",
  "auth_token",
].filter((name): name is string => Boolean(name));

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

function hasSessionCookie(request: NextRequest): boolean {
  return SESSION_COOKIE_NAMES.some((name) => Boolean(request.cookies.get(name)?.value));
}

async function verifySession(cookieHeader: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/api/v1/auth/get-me`, {
      method: "GET",
      headers: { cookie: cookieHeader },
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });

    if (!res.ok) return false;
    const body = (await res.json().catch(() => null)) as { data?: unknown } | null;
    return Boolean(body?.data);
  } catch {
    return false;
  }
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isProtected = PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

  if (!isProtected) {
    return NextResponse.next();
  }

  const loginUrl = new URL("/auth/login", request.url);
  loginUrl.searchParams.set("next", pathname);

  if (!hasSessionCookie(request)) {
    return NextResponse.redirect(loginUrl);
  }

  const cookieHeader = request.headers.get("cookie") ?? "";
  const isValid = await verifySession(cookieHeader);

  if (!isValid) {
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/my-tasks/:path*",
    "/team-members/:path*",
    "/team-tasks/:path*",
    "/profile/:path*",
  ],
};

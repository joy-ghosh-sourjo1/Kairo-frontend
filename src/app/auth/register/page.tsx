"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Building2,
  CheckSquare,
  Loader2,
  Mail,
  Phone,
  User,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "../_components/password-input";
import { ThemeToggle } from "../_components/theme-toggle";
import { AuthApi } from "@/lib/api/authApi";
import { useAuth } from "@/lib/auth/authProvider";
import { getErrorMessage } from "@/lib/apiClient";
import { userSchema } from "@/Schema/user.schema";
import { useMutation } from "@tanstack/react-query";

export default function RegisterPage() {
  const router = useRouter();
  const { refetchUser } = useAuth();
  const [loading, setLoading] = useState(false);

  const {
    mutate: registerUser,
    isPending,
    error,
  } = useMutation({
    mutationFn: (payload: any) => AuthApi.register(payload),
    onSuccess: async () => {
      toast.success("Account created successfully!");
      await refetchUser();
      router.push("/auth/verify-otp"); // ba je page e redirect koren
    },
    onError: (err) => {
      toast.error(getErrorMessage(err));
    },
  });
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone_number: String(formData.get("phone_number") ?? "").trim(),
      dept: String(formData.get("dept") ?? "").trim(),
      password: String(formData.get("password") ?? ""),
    };
    const results = userSchema.safeParse(payload);
    if (!results.success) {
      toast(results.error.issues[0]?.message ?? "Invalid Input");
      return
    }
    registerUser(results?.data);
    // try {
    //   await AuthApi.register(payload);
    //   await refetchUser();
    //   toast.success("Account created successfully", {
    //     description: "Welcome to Kairo. You are now signed in.",
    //   });
    //   router.replace("/dashboard");
    // } catch (err) {
    //   const message = getErrorMessage(err, "Unable to create account");
    //   setError(message);
    //   toast.error(message);
    // } finally {
    //   setLoading(false);
    // }
    // console.log("Registering user:",payload);
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-x-hidden bg-background px-4 py-8 text-foreground sm:p-6">
      {/* Subtle ambient background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-72 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(79,70,229,0.10),transparent)] dark:bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(94,106,210,0.16),transparent)]"
      />

      <div className="relative z-10 w-full max-w-[440px]">
        {/* Top bar */}
        <div className="mb-4 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground"
          >
            <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs">
              <CheckSquare className="size-4" aria-hidden="true" />
            </span>
            <span>Kairo</span>
          </Link>
          <ThemeToggle />
        </div>

        {/* Centered Auth Card */}
        <Card className="w-full rounded-2xl border border-border bg-card shadow-sm ring-0 [--card-spacing:--spacing(6)] sm:[--card-spacing:--spacing(8)]">
          <CardHeader className="flex flex-col items-center gap-2.5 pb-1 text-center">
            <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
              <CheckSquare className="size-5" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1">
              <CardTitle className="font-sans text-xl font-semibold normal-case tracking-tight text-foreground sm:text-[22px]">
                Create your account
              </CardTitle>
              <CardDescription className="text-[13px] leading-[18px] text-pretty">
                Start organizing your team’s tasks and reminders in minutes.
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-lg border border-destructive/25 bg-destructive/10 px-3 py-2.5 text-[13px] leading-snug text-destructive"
                >
                  <AlertCircle
                    className="mt-0.5 size-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{getErrorMessage(error)}</span>
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor="reg-name"
                  className="text-xs font-medium normal-case tracking-normal text-foreground"
                >
                  Full Name
                  <span className="text-destructive" aria-hidden="true">
                    *
                  </span>
                </Label>
                <div className="relative">
                  <User
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    id="reg-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    disabled={loading}
                    placeholder="Enter your full name"
                    // onChange={() => error && error(null)}
                    className="h-10 rounded-lg border border-input bg-background py-2 pl-9 pr-3 text-sm transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor="reg-email"
                  className="text-xs font-medium normal-case tracking-normal text-foreground"
                >
                  Email
                  <span className="text-destructive" aria-hidden="true">
                    *
                  </span>
                </Label>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    id="reg-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    disabled={loading}
                    placeholder="name@company.com"
                    // onChange={() => error && setError(null)}
                    className="h-10 rounded-lg border border-input bg-background py-2 pl-9 pr-3 text-sm transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor="reg-phone"
                  className="text-xs font-medium normal-case tracking-normal text-foreground"
                >
                  Phone{" "}
                </Label>
                <div className="relative">
                  <Phone
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    id="reg-phone"
                    name="phone_number"
                    type="tel"
                    autoComplete="tel"
                    disabled={loading}
                    placeholder="Enter your phone number"
                    className="h-10 rounded-lg border border-input bg-background py-2 pl-9 pr-3 text-sm transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor="dept"
                  className="text-xs font-medium normal-case tracking-normal text-foreground"
                >
                  Department{" "}
                </Label>
                <div className="relative">
                  <Building2
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    id="dept"
                    name="dept"
                    type="text"
                    disabled={loading}
                    placeholder="e.g. Engineering, Marketing"
                    className="h-10 rounded-lg border border-input bg-background py-2 pl-9 pr-3 text-sm transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor="reg-password"
                  className="text-xs font-medium normal-case tracking-normal text-foreground"
                >
                  Password
                  <span className="text-destructive" aria-hidden="true">
                    *
                  </span>
                </Label>
                <PasswordInput
                  id="reg-password"
                  name="password"
                  autoComplete="new-password"
                  required
                  disabled={loading}
                  showIcon
                  placeholder="At least 8 characters"
                />
              </div>

              <Button
                type="submit"
                disabled={isPending}
                className="mt-1 h-10 w-full gap-2 rounded-lg bg-primary text-sm font-medium normal-case tracking-normal text-primary-foreground shadow-xs transition-colors hover:bg-primary/90"
              >
                {isPending && (
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                )}
                <span>
                  {loading ? "Creating account..." : "Create Account"}
                </span>
              </Button>
            </form>
          </CardContent>

          <CardFooter className="justify-center border-t border-border bg-muted/30">
            <p className="text-[13px] text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/auth/login"
                className="font-medium text-primary transition-colors hover:underline"
              >
                Log in
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

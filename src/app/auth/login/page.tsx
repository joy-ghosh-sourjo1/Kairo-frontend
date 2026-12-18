import Link from "next/link";
import { CheckSquare } from "lucide-react";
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

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 sm:p-6 bg-background text-foreground">
      {/* Theme Toggle */}
      <div className="w-full max-w-md flex justify-end mb-4">
        <ThemeToggle />
      </div>

      {/* Centered Auth Card */}
      <Card className="w-full max-w-md rounded-xl border border-border bg-card shadow-sm ring-0 [--card-spacing:--spacing(5)] sm:[--card-spacing:--spacing(8)]">
        <CardHeader className="flex flex-col items-center gap-2 text-center">
          <div className="flex size-10 items-center justify-center rounded-[10px] bg-primary text-primary-foreground">
            <CheckSquare className="size-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1">
            <CardTitle className="font-sans text-xl font-semibold normal-case tracking-tight text-foreground">
              Welcome back
            </CardTitle>
            <CardDescription className="text-[13px] leading-[18px] text-pretty">
              Log in to your Kairo workspace to view team and personal tasks.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          <form className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="login-email"
                className="text-xs font-medium normal-case tracking-normal text-foreground"
              >
                Email
                <span className="text-destructive" aria-hidden="true">
                  *
                </span>
              </Label>
              <Input
                id="login-email"
                type="email"
                required
                placeholder="Enter your email"
                className="rounded-lg border-border bg-background px-3 py-2 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <Label
                  htmlFor="login-password"
                  className="text-xs font-medium normal-case tracking-normal text-foreground"
                >
                  Password
                  <span className="text-destructive" aria-hidden="true">
                    *
                  </span>
                </Label>
                <Link
                  href="/auth/forgot-password"
                  className="text-xs font-medium text-primary hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <PasswordInput
                id="login-password"
                required
                placeholder="Enter your password"
              />
            </div>

            <Button
              type="submit"
              className="mt-1 h-10 w-full rounded-lg bg-primary text-sm font-medium normal-case tracking-normal text-primary-foreground hover:bg-primary/90"
            >
              Log In
            </Button>
          </form>
        </CardContent>

        <CardFooter className="justify-center border-t border-border">
          <p className="text-[13px] text-muted-foreground">
            Don’t have an account?{" "}
            <Link
              href="/auth/register"
              className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-300"
            >
              Register
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}

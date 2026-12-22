"use client";

import Link from "next/link";
import { ArrowLeft, CheckSquare, Mail } from "lucide-react";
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
import { ThemeToggle } from "../_components/theme-toggle";

export default function ForgotPasswordPage() {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const payload = {
      email: String(formData.get("email") ?? "").trim(),
    };

    // TODO: Call forgot password API with payload
    console.log("Forgot password submit:", payload);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 sm:p-6 bg-background text-foreground">
      {/* Theme Toggle */}
      <div className="w-full max-w-md flex justify-end mb-4">
        <ThemeToggle />
      </div>

      {/* Centered Auth Card */}
      <Card className="w-full max-w-md rounded-xl border border-border bg-card shadow-sm ring-0 [--card-spacing:--spacing(5)] sm:[--card-spacing:--spacing(8)]">
        <CardHeader className="flex flex-col items-center gap-2 text-center">
          <div className="mb-1 flex items-center gap-2">
            <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <CheckSquare className="size-3.5" aria-hidden="true" />
            </div>
            <span className="text-sm font-medium text-foreground">Kairo</span>
          </div>

          <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Mail className="size-5" aria-hidden="true" />
          </div>

          <div className="flex flex-col gap-1">
            <CardTitle className="font-sans text-xl font-semibold normal-case tracking-tight text-foreground">
              Forgot password?
            </CardTitle>
            <CardDescription className="text-[13px] leading-[18px] text-pretty">
              Enter your account email and we’ll send you a 6-digit verification
              code.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="forgot-email"
                className="text-xs font-medium normal-case tracking-normal text-foreground"
              >
                Email
                <span className="text-destructive" aria-hidden="true">
                  *
                </span>
              </Label>
              <Input
                id="forgot-email"
                name="email"
                type="email"
                required
                placeholder="Enter your email"
                className="rounded-lg border-border bg-background px-3 py-2 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
              />
            </div>

            <Button
              type="submit"
              className="mt-1 h-10 w-full rounded-lg bg-primary text-sm font-medium normal-case tracking-normal text-primary-foreground hover:bg-primary/90"
            >
              Send Reset Code
            </Button>
          </form>
        </CardContent>

        <CardFooter className="justify-center border-t border-border">
          <Link
            href="/auth/login"
            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Back to Log In</span>
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}

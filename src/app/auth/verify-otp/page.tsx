"use client";

import Link from "next/link";
import { ArrowLeft, CheckSquare, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ThemeToggle } from "../_components/theme-toggle";
import { OtpInput } from "./_components/otp-input";

export default function VerifyOtpPage() {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const payload = {
      otp: String(formData.get("otp") ?? ""),
    };

    // TODO: Call verify OTP API with payload
    console.log("Verify OTP submit:", payload);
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
            <MailCheck className="size-5" aria-hidden="true" />
          </div>

          <div className="flex flex-col gap-1">
            <CardTitle className="font-sans text-xl font-semibold normal-case tracking-tight text-foreground">
              Check your email
            </CardTitle>
            <CardDescription className="text-[13px] leading-[18px] text-pretty">
              We sent a 6-digit verification code to your email address.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <OtpInput />

            <Button
              type="submit"
              className="h-10 w-full rounded-lg bg-primary text-sm font-medium normal-case tracking-normal text-primary-foreground hover:bg-primary/90"
            >
              Verify Code
            </Button>
          </form>

          <div className="mt-4 text-center">
            <p className="text-[13px] tabular-nums text-muted-foreground">
              Didn’t receive the code?{" "}
              <button
                type="button"
                className="text-xs font-medium text-primary hover:underline"
              >
                Resend code
              </button>
            </p>
          </div>
        </CardContent>

        <CardFooter className="justify-center border-t border-border">
          <Link
            href="/auth/forgot-password"
            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Change email</span>
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}

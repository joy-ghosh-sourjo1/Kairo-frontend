import Link from "next/link";
import { Camera, CheckSquare } from "lucide-react";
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

export default function RegisterPage() {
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
              Create your account
            </CardTitle>
            <CardDescription className="text-[13px] leading-[18px] text-pretty">
              Start organizing your team’s tasks and reminders in minutes.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          <form className="flex flex-col gap-4">
            {/* Profile Photo */}
            <div className="flex items-center gap-4">
              <Label
                htmlFor="reg-photo"
                className="flex size-14 shrink-0 cursor-pointer items-center justify-center rounded-full border border-dashed border-border bg-muted text-muted-foreground transition-colors hover:border-primary"
              >
                <Camera className="size-5" aria-hidden="true" />
                <input
                  id="reg-photo"
                  type="file"
                  accept="image/*"
                  className="sr-only"
                />
              </Label>
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-medium text-foreground">
                  Profile Photo
                </span>
                <span className="text-[13px] text-muted-foreground">
                  Optional circular avatar
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="reg-name"
                className="text-xs font-medium normal-case tracking-normal text-foreground"
              >
                Name
                <span className="text-destructive" aria-hidden="true">
                  *
                </span>
              </Label>
              <Input
                id="reg-name"
                type="text"
                required
                placeholder="Enter your full name"
                className="rounded-lg border-border bg-background px-3 py-2 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
              />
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
              <Input
                id="reg-email"
                type="email"
                required
                placeholder="Enter your email"
                className="rounded-lg border-border bg-background px-3 py-2 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="reg-phone"
                className="text-xs font-medium normal-case tracking-normal text-foreground"
              >
                Phone
              </Label>
              <Input
                id="reg-phone"
                type="tel"
                placeholder="Enter your phone number"
                className="rounded-lg border-border bg-background px-3 py-2 text-sm focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
              />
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
                required
                placeholder="At least 8 characters"
              />
            </div>

            <Button
              type="submit"
              className="mt-1 h-10 w-full rounded-lg bg-primary text-sm font-medium normal-case tracking-normal text-primary-foreground hover:bg-primary/90"
            >
              Create Account
            </Button>
          </form>
        </CardContent>

        <CardFooter className="justify-center border-t border-border">
          <p className="text-[13px] text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/auth/login"
              className="text-xs font-medium text-primary hover:underline"
            >
              Log in
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verify OTP",
  description: "Verify your one-time passcode to continue.",
};

export default function VerifyOtpLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

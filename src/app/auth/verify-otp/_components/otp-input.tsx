"use client";

import { useRef, useState } from "react";
import { Input } from "@/components/ui/input";

const OTP_LENGTH = 6;

export function OtpInput() {
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const [otp, setOtp] = useState("");

  function syncOtp() {
    setOtp(inputsRef.current.map((el) => el?.value ?? "").join(""));
  }

  function handleChange(index: number, value: string) {
    const digit = value.replace(/[^0-9]/g, "").slice(0, 1);
    const input = inputsRef.current[index];
    if (input) input.value = digit;
    syncOtp();
    if (digit && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (e.key === "Backspace" && !e.currentTarget.value && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  }

  return (
    <div
      className="flex items-center justify-center gap-1.5 sm:gap-2"
      role="group"
      aria-label="6-digit verification code"
    >
      <input type="hidden" name="otp" value={otp} />
      {Array.from({ length: OTP_LENGTH }).map((_, index) => (
        <Input
          key={index}
          ref={(el) => {
            inputsRef.current[index] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          aria-label={`Digit ${index + 1}`}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          className="h-11 w-9 sm:h-12 sm:w-12 rounded-lg border-border bg-background px-0 text-center text-base font-semibold tabular-nums focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
        />
      ))}
    </div>
  );
}

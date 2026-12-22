"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type PasswordInputProps = {
  id: string;
  name?: string;
  placeholder: string;
  required?: boolean;
  disabled?: boolean;
  autoComplete?: string;
  showIcon?: boolean;
  className?: string;
};

export function PasswordInput({
  id,
  name,
  placeholder,
  required,
  disabled,
  autoComplete,
  showIcon = false,
  className,
}: PasswordInputProps) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative">
      {showIcon && (
        <Lock
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
      )}
      <Input
        id={id}
        name={name}
        type={show ? "text" : "password"}
        required={required}
        disabled={disabled}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className={cn(
          "h-10 rounded-lg border border-input bg-background py-2 pr-10 text-sm transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30",
          showIcon ? "pl-9" : "pl-3",
          className
        )}
      />
      <button
        type="button"
        disabled={disabled}
        onClick={() => setShow((prev) => !prev)}
        aria-label={show ? "Hide password" : "Show password"}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground disabled:pointer-events-none disabled:opacity-50"
      >
        {show ? (
          <EyeOff className="size-4" aria-hidden="true" />
        ) : (
          <Eye className="size-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

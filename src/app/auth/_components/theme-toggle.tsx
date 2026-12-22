"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  function toggleTheme() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      className="h-8 gap-1.5 rounded-lg border-border bg-card px-2.5 text-xs font-medium normal-case tracking-normal text-muted-foreground shadow-xs transition-colors hover:bg-muted hover:text-foreground"
    >
      <Sun
        className="hidden size-4 text-amber-400 dark:block"
        aria-hidden="true"
      />
      <Moon className="block size-4 dark:hidden" aria-hidden="true" />
      <span className="hidden dark:inline">Light</span>
      <span className="inline dark:hidden">Dark</span>
    </Button>
  );
}

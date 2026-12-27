import { BrandLogo } from "@/components/brand-logo";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading 3S Softech Ltd. workspace"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-background px-4 py-12 text-foreground sm:px-6"
    >
      {/* Ambient 3S Gold radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(253,203,10,0.18),transparent)] dark:bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(253,203,10,0.14),transparent)]"
      />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-6 text-center">
        {/* Dual-ring orbital brand emblem */}
        <div className="relative flex size-20 items-center justify-center rounded-2xl bg-card shadow-sm ring-1 ring-border">
          <span
            aria-hidden="true"
            className="absolute -inset-1.5 animate-spin rounded-[22px] border-2 border-transparent border-t-[#FDCB0A] border-r-[#35363A]/40 dark:border-r-[#FDCB0A]/30"
          />
          <span
            aria-hidden="true"
            className="absolute inset-1 rounded-xl border border-dashed border-border/80"
          />
          <BrandLogo showWordmark={false} size="sm" />
        </div>

        {/* Brand identity & status copy */}
        <div className="flex flex-col items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDCB0A]/40 bg-[#FDCB0A]/15 px-3 py-0.5 text-[11px] font-semibold tracking-wide text-foreground dark:text-[#FDCB0A]">
            <span className="size-1.5 animate-pulse rounded-full bg-[#FDCB0A]" />
            3S SOFTECH LTD.
          </span>
          <h1 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
            Preparing your workspace
          </h1>
          <p className="max-w-xs text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
            Syncing tasks, team updates, and reminders. Taking technology
            forward...
          </p>
        </div>

        {/* 3S gradient progress bar */}
        <div className="h-1.5 w-48 overflow-hidden rounded-full bg-muted sm:w-56">
          <div className="h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-[#FDCB0A] via-amber-400 to-[#35363A] dark:to-[#FDCB0A]" />
        </div>
      </div>

      {/* Realistic workspace skeleton preview */}
      <div
        aria-hidden="true"
        className="relative z-10 mt-10 hidden w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-card/85 shadow-xs backdrop-blur-xs sm:block"
      >
        {/* Mock top bar */}
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <div className="flex items-center gap-2.5">
            <div className="size-2.5 rounded-full bg-[#FDCB0A]" />
            <div className="h-3 w-28 animate-pulse rounded bg-muted" />
          </div>
          <div className="flex items-center gap-2">
            <div className="h-6 w-16 animate-pulse rounded-md bg-muted" />
            <div className="size-7 animate-pulse rounded-full bg-muted" />
          </div>
        </div>

        <div className="flex flex-col gap-4 p-5">
          {/* Mock stat cards */}
          <div className="grid grid-cols-3 gap-3">
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                className="rounded-xl border border-border bg-background/80 p-3.5"
              >
                <div className="mb-2 flex items-center justify-between">
                  <div className="h-2.5 w-16 animate-pulse rounded bg-muted" />
                  <div className="size-5 animate-pulse rounded-md bg-[#FDCB0A]/20" />
                </div>
                <div className="h-5 w-10 animate-pulse rounded bg-muted" />
              </div>
            ))}
          </div>

          {/* Mock task list rows */}
          <div className="rounded-xl border border-border bg-background/80">
            {[0, 1, 2].map((row) => (
              <div
                key={row}
                className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 last:border-b-0"
              >
                <div className="flex items-center gap-3">
                  <div className="size-4 animate-pulse rounded bg-muted" />
                  <div className="h-3 w-40 animate-pulse rounded bg-muted md:w-56" />
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="h-5 w-14 animate-pulse rounded-full bg-[#FDCB0A]/20" />
                  <div className="h-5 w-16 animate-pulse rounded-full bg-muted" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

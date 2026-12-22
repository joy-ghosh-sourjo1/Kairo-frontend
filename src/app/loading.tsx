import { KairoLogo } from "@/components/kairo-logo";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className="flex min-h-screen w-full flex-col items-center justify-center bg-background px-4 py-10 text-foreground sm:px-6"
    >
      <div className="flex w-full max-w-sm flex-col items-center gap-6 text-center">
        {/* Brand mark with subtle ambient ring */}
        <div className="relative flex size-14 items-center justify-center sm:size-16">
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-spin rounded-2xl border-2 border-border border-t-primary"
          />
          <KairoLogo showWordmark={false} size="lg" />
        </div>

        {/* Status copy */}
        <div className="flex flex-col gap-1.5">
          <p className="text-sm font-semibold tracking-tight text-foreground sm:text-base">
            Loading Kairo
          </p>
          <p className="text-xs text-muted-foreground sm:text-[13px]">
            Preparing your workspace, please wait a moment...
          </p>
        </div>

        {/* Subtle indeterminate progress bar */}
        <div className="h-1 w-40 overflow-hidden rounded-full bg-muted sm:w-48">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-primary/80" />
        </div>
      </div>

      {/* Responsive subtle skeleton preview cards for larger screens */}
      <div
        aria-hidden="true"
        className="mt-10 hidden w-full max-w-3xl grid-cols-1 gap-4 px-2 sm:grid sm:grid-cols-2 lg:grid-cols-3"
      >
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            className={`rounded-xl border border-border bg-card p-4 shadow-xs ${
              index === 2 ? "hidden lg:block" : ""
            }`}
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="h-3 w-20 animate-pulse rounded bg-muted" />
              <div className="h-5 w-12 animate-pulse rounded-full bg-muted" />
            </div>
            <div className="space-y-2">
              <div className="h-3.5 w-4/5 animate-pulse rounded bg-muted" />
              <div className="h-3 w-3/5 animate-pulse rounded bg-muted/70" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

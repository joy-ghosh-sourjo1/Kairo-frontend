import Image from "next/image";
import { cn } from "@/lib/utils";

type BrandLogoSize = "sm" | "md" | "lg";
type BrandLogoVariant = "mark" | "full";

const MARK_SIZES: Record<BrandLogoSize, { width: number; height: number; className: string }> = {
  sm: { width: 52, height: 16, className: "h-4 w-auto" },
  md: { width: 64, height: 20, className: "h-5 w-auto" },
  lg: { width: 78, height: 24, className: "h-6 w-auto" },
};

const FULL_SIZES: Record<BrandLogoSize, { width: number; height: number; className: string }> = {
  sm: { width: 112, height: 45, className: "h-9 w-auto" },
  md: { width: 136, height: 55, className: "h-11 w-auto" },
  lg: { width: 168, height: 68, className: "h-14 w-auto" },
};

export function BrandLogo({
  className,
  showWordmark = true,
  size = "md",
  variant = "mark",
}: {
  className?: string;
  showWordmark?: boolean;
  size?: BrandLogoSize;
  variant?: BrandLogoVariant;
}) {
  if (variant === "full") {
    const dims = FULL_SIZES[size];
    return (
      <span
        className={cn(
          "inline-flex items-center rounded-lg bg-white px-2.5 py-1.5 ring-1 ring-border/50 dark:ring-white/15",
          className,
        )}
      >
        <Image
          src="/3s-logo.png"
          alt="3S Softech Ltd. — Taking Technology Forward"
          width={dims.width}
          height={dims.height}
          className={cn(dims.className, "shrink-0 object-contain")}
          priority
        />
      </span>
    );
  }

  const dims = MARK_SIZES[size];

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="inline-flex shrink-0 items-center justify-center rounded-lg bg-white px-2 py-1 shadow-xs ring-1 ring-border/60 dark:ring-white/15">
        <Image
          src="/3s-mark.png"
          alt={showWordmark ? "" : "3S Softech Ltd."}
          width={dims.width}
          height={dims.height}
          className={cn(dims.className, "shrink-0 object-contain")}
          aria-hidden={showWordmark ? true : undefined}
          priority
        />
      </span>
      {showWordmark && (
        <span className="text-base font-semibold tracking-tight text-foreground">
          3S Softech Ltd.
        </span>
      )}
    </span>
  );
}

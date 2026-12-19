import { useId } from "react";
import { cn } from "@/lib/utils";

export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-3", className)} aria-hidden="true">
      <path
        d="M12 1.4 14.1 9.2 22 12l-7.9 2.8L12 22.6 9.9 14.8 2 12l7.9-2.8Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
      />
    </svg>
  );
}

export function Eyebrow({
  children,
  className,
  light = false,
}: {
  children: React.ReactNode;
  className?: string;
  light?: boolean;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.32em]",
        light ? "text-gold" : "text-emerald",
        className,
      )}
    >
      <Star className={light ? "text-gold" : "text-gold-ink"} />
      {children}
    </p>
  );
}

export function GeometricField({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");

  return (
    <svg
      className={cn("absolute inset-0 h-full w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id={id} width="96" height="96" patternUnits="userSpaceOnUse">
          <path
            d="M48 10 55 40 86 48 55 56 48 86 41 56 10 48 41 40Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.6"
          />
          <rect
            x="34"
            y="34"
            width="28"
            height="28"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.45"
            transform="rotate(45 48 48)"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

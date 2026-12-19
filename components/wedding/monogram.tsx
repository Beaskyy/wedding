import { cn } from "@/lib/utils";
import { wedding } from "@/lib/wedding";

export function Monogram({
  className,
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <span className={cn("relative inline-grid size-11 place-items-center", className)}>
      <svg viewBox="0 0 64 64" className="absolute inset-0 text-gold" aria-hidden="true">
        <circle cx="32" cy="32" r="30.25" fill="none" stroke="currentColor" strokeWidth="0.75" />
      </svg>
      <span
        className={cn(
          "font-display text-[0.95rem] leading-none tracking-[0.12em]",
          light ? "text-ivory" : "text-emerald",
        )}
      >
        {wedding.monogram.left}
        <span className="px-[0.08em] text-gold">·</span>
        {wedding.monogram.right}
      </span>
      <span className="sr-only">
        {wedding.bride.first} and {wedding.groom.first}
      </span>
    </span>
  );
}

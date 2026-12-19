import Image from "next/image";
import { getImageSlot, type ImageSlotId } from "@/lib/images";
import { cn } from "@/lib/utils";

const ratios = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  couple: "aspect-[5/4]",
  gallery: "aspect-[16/9] sm:aspect-[21/9]",
  hero: "h-full min-h-[280px]",
} as const;

export function ImagePlaceholder({
  id,
  ratio = "portrait",
  treatment = "framed",
  className,
  frameClassName,
  priority = false,
  sizes = "(min-width: 1024px) 40vw, 100vw",
}: {
  id: ImageSlotId;
  ratio?: keyof typeof ratios;
  treatment?: "framed" | "plain" | "quiet";
  className?: string;
  frameClassName?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const slot = getImageSlot(id);

  return (
    <figure className={cn("relative", ratio === "hero" && "h-full", className)}>
      {treatment === "framed" ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-5 top-5 border border-gold/70"
        />
      ) : null}
      <div
        className={cn(
          "relative overflow-hidden border border-emerald/10 bg-[radial-gradient(120%_90%_at_50%_12%,#F7F3EB_0%,#E7DFD2_68%,#DDD2C0_100%)]",
          treatment === "framed" && "mr-3 mb-3",
          ratios[ratio],
          frameClassName,
        )}
      >
        {slot.src ? (
          <Image
            src={slot.src}
            alt={slot.alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-5">
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            {treatment === "quiet" ? (
              <span className="block h-px w-full bg-emerald/15" aria-hidden="true" />
            ) : (
              <span className="plate-mark font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-none tracking-[0.14em] text-emerald/20">
                {slot.mark}
              </span>
            )}
            <span className="flex items-end justify-between gap-4">
              <span className="text-[0.62rem] font-medium uppercase tracking-[0.28em] text-emerald">
                {slot.label}
              </span>
              <span className="text-[0.62rem] uppercase tracking-[0.22em] text-gold-ink">
                24 · 04 · 2027
              </span>
            </span>
          </div>
        )}
      </div>
      {slot.src ? <figcaption className="sr-only">{slot.label}</figcaption> : null}
    </figure>
  );
}

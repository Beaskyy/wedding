"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Maximize2, X } from "lucide-react";
import { getImageSlot, type ImageSlotId } from "@/lib/images";
import { cn } from "@/lib/utils";

const ratios = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  couple: "aspect-[5/4]",
  gallery: "aspect-[16/9] sm:aspect-[21/9]",
  hero: "h-full min-h-[220px]",
} as const;

const ease = [0.22, 1, 0.36, 1] as const;

export function ImagePlaceholder({
  id,
  ratio = "portrait",
  treatment = "framed",
  className,
  frameClassName,
  priority = false,
  sizes = "(min-width: 1024px) 40vw, 100vw",
  zoomable = false,
}: {
  id: ImageSlotId;
  ratio?: keyof typeof ratios;
  treatment?: "framed" | "plain" | "quiet";
  className?: string;
  frameClassName?: string;
  priority?: boolean;
  sizes?: string;
  zoomable?: boolean;
}) {
  const slot = getImageSlot(id);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const canZoom = zoomable && Boolean(slot.src);

  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <figure className={cn("group relative", ratio === "hero" && "h-full", className)}>
        {treatment === "framed" ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 right-5 top-5 border border-gold/70 transition-transform duration-700 ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5"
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
            <>
              <Image
                src={slot.src}
                alt={slot.alt}
                fill
                priority={priority}
                sizes={sizes}
                className={cn(
                  "object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.02]",
                  slot.objectPosition,
                )}
              />
              {canZoom ? (
                <button
                  ref={triggerRef}
                  type="button"
                  onClick={() => setOpen(true)}
                  aria-label={`View ${slot.label} larger`}
                  className="no-print absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-ivory/40 bg-forest/75 px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.22em] text-ivory opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 focus-visible:opacity-100"
                >
                  <Maximize2 className="size-3" aria-hidden="true" />
                  <span>View</span>
                </button>
              ) : null}
            </>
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

      <AnimatePresence>
        {open && slot.src ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={slot.label}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
            onClick={() => setOpen(false)}
            className="no-print fixed inset-0 z-[80] flex items-center justify-center bg-forest/90 p-5 backdrop-blur-sm sm:p-10"
          >
            <motion.div
              initial={reduce ? false : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reduce ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.3, ease }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-3xl flex-col border border-gold/50 bg-ivory p-4 shadow-2xl sm:p-6"
            >
              <div className="mb-3 flex items-center justify-between gap-4">
                <p className="text-[0.66rem] uppercase tracking-[0.28em] text-gold-ink">
                  {slot.label}
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close photograph"
                  className="inline-flex items-center gap-1.5 text-[0.66rem] uppercase tracking-[0.24em] text-emerald hover:text-gold-ink"
                >
                  <span>Close</span>
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              </div>
              <div className="relative aspect-[3/4] max-h-[74vh] w-full overflow-hidden bg-beige/40 sm:aspect-[4/3]">
                <Image
                  src={slot.src}
                  alt={slot.alt}
                  fill
                  sizes="(min-width: 768px) 760px, 95vw"
                  className="object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

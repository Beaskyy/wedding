"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MapPin } from "lucide-react";
import { wedding } from "@/lib/wedding";

const ease = [0.22, 1, 0.36, 1] as const;

export function VenueMap() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(wedding.venue.full)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="no-print mt-5">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        className="inline-flex items-center gap-2 border border-emerald/25 px-3.5 py-2 text-[0.64rem] uppercase tracking-[0.24em] text-emerald transition-colors duration-300 hover:border-emerald hover:bg-emerald hover:text-ivory"
      >
        <MapPin className="size-3" aria-hidden="true" />
        <span>{open ? "Hide map" : "Preview map"}</span>
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={reduce ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduce ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: reduce ? 0 : 0.35, ease }}
            className="overflow-hidden"
          >
            <div className="mt-4 overflow-hidden border border-gold/60 bg-beige/40">
              <iframe
                title={`Map of ${wedding.venue.full}`}
                src={embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-56 w-full border-0"
              />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

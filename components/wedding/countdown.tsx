"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { GeometricField } from "@/components/wedding/ornament";
import { NIKAH_AT, wedding } from "@/lib/wedding";

type Remaining = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const ease = [0.22, 1, 0.36, 1] as const;

function remainingFrom(now: number): Remaining | null {
  const diff = NIKAH_AT - now;
  if (diff <= 0) return null;
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

function pad(value: number) {
  return value.toString().padStart(2, "0");
}

export function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const remaining = now === null ? undefined : remainingFrom(now);
  const announcement =
    remaining == null
      ? ""
      : `${remaining.days} days, ${remaining.hours} hours and ${remaining.minutes} minutes until the nikah.`;

  return (
    <section
      data-nav-theme="dark"
      className="relative overflow-hidden bg-emerald py-20 text-ivory sm:py-24 lg:py-28"
      aria-labelledby="countdown-title"
    >
      <GeometricField className="pointer-events-none text-gold/[0.08]" />
      <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14">
        <p id="countdown-title" className="text-[0.68rem] uppercase tracking-[0.34em] text-gold">
          Until the nikah
        </p>

        <p className="sr-only" aria-live="polite">
          {now === null ? "Counting down to the nikah." : remaining ? announcement : "The celebration has begun."}
        </p>

        {remaining === null ? (
          <div className="mt-10 max-w-3xl">
            <p className="font-display text-[clamp(3rem,7vw,6rem)] italic leading-[0.92]">
              The celebration has begun.
            </p>
            <p lang="ar" dir="rtl" className="mt-8 font-arabic text-4xl text-gold">
              الحمد لله
            </p>
            <p className="mt-3 text-[0.68rem] uppercase tracking-[0.28em] text-ivory/75">Alhamdulillah</p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-0" aria-hidden="true">
            <Unit label="Days" value={remaining ? String(remaining.days) : "—"} rule={false} />
            <Unit label="Hours" value={remaining ? pad(remaining.hours) : "—"} />
            <Unit label="Minutes" value={remaining ? pad(remaining.minutes) : "—"} />
            <Unit label="Seconds" value={remaining ? pad(remaining.seconds) : "—"} />
          </div>
        )}

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-gold/40 pt-6 sm:flex-row sm:items-center">
          <p className="text-[0.68rem] uppercase tracking-[0.28em] text-ivory/70">
            {wedding.date.display}
            <span className="px-3 text-gold">·</span>
            {wedding.date.time}
            <span className="px-3 text-gold">·</span>
            {wedding.venue.city}
          </p>
          <a
            href="#rsvp"
            className="no-print text-[0.68rem] uppercase tracking-[0.28em] text-gold transition-colors hover:text-ivory"
          >
            Confirm attendance →
          </a>
        </div>
      </div>
    </section>
  );
}

function Unit({ label, value, rule = true }: { label: string; value: string; rule?: boolean }) {
  const reduce = useReducedMotion();

  return (
    <div className={rule ? "lg:border-l lg:border-gold/35 lg:pl-8" : "lg:pr-8"}>
      <div className="overflow-hidden font-display text-[clamp(3.4rem,7vw,6.6rem)] leading-[0.86] tabular-nums">
        <motion.span
          key={value}
          className="block"
          initial={reduce ? false : { y: "55%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration: reduce ? 0 : 0.38, ease }}
        >
          {value}
        </motion.span>
      </div>
      <p className="mt-3 text-[0.64rem] uppercase tracking-[0.32em] text-gold">{label}</p>
    </div>
  );
}

"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ImagePlaceholder } from "@/components/wedding/image-placeholder";
import { useInvitation } from "@/components/wedding/invitation-shell";
import { wedding } from "@/lib/wedding";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { enteredNow } = useInvitation();
  const reduce = useReducedMotion();
  const rise = enteredNow && reduce !== true;
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  return (
    <section
      ref={sectionRef}
      id="home"
      data-nav-theme="light"
      className="relative grid min-h-svh grid-cols-1 overflow-x-clip bg-ivory lg:grid-cols-[minmax(0,1.18fr)_minmax(300px,0.82fr)] lg:grid-rows-[1fr_auto]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <motion.span
          lang="ar"
          dir="rtl"
          style={reduce ? undefined : { y: watermarkY }}
          className="font-arabic absolute left-3 top-16 text-[clamp(11rem,26vw,22rem)] leading-[0.82] text-emerald/[0.08] sm:left-6 sm:top-20 lg:left-10 lg:top-20"
        >
          {wedding.date.dayArabic}
        </motion.span>
      </div>

      <div className="relative z-10 flex flex-col justify-end px-5 pt-24 sm:px-8 sm:pt-28 lg:col-start-1 lg:row-start-1 lg:px-14 lg:pt-32 lg:pb-6">
        <motion.p
          className="text-[0.68rem] uppercase tracking-[0.34em] text-moss"
          {...riseMotion(rise, 0, 10)}
        >
          {wedding.together}
        </motion.p>

        <h1 className="mt-6 min-w-0 text-emerald">
          <NameLine rise={rise} delay={0.05}>
            {wedding.bride.first}
          </NameLine>
          <NameLine
            rise={rise}
            delay={0.12}
            className="mt-3 block pl-[12%] font-display text-[clamp(1.45rem,3vw,2.7rem)] italic leading-none text-emerald/75"
          >
            {wedding.bride.second}
          </NameLine>
          <motion.span
            className="my-1 block pl-[6%] font-display text-[clamp(2.2rem,5vw,4.2rem)] italic leading-none text-gold-ink"
            {...riseMotion(rise, 0.18, 12)}
          >
            &
          </motion.span>
          <NameLine rise={rise} delay={0.22}>
            {wedding.groom.first}
          </NameLine>
          <NameLine
            rise={rise}
            delay={0.3}
            className="mt-3 block pl-[12%] font-display text-[clamp(1.45rem,3vw,2.7rem)] italic leading-none text-emerald/75"
          >
            {wedding.groom.second}
          </NameLine>
        </h1>
      </div>

      <div className="relative z-10 order-3 flex items-end justify-between gap-6 px-5 py-6 sm:px-8 lg:order-none lg:col-start-1 lg:row-start-2 lg:px-14 lg:pb-10">
        <motion.p
          {...riseMotion(rise, 0.34, 12)}
        >
          <span className="block font-display text-[clamp(1.7rem,3vw,2.4rem)] leading-none text-emerald">
            {wedding.date.day} {wedding.date.month} {wedding.date.year}
          </span>
          <span className="mt-3 block text-[0.68rem] uppercase tracking-[0.28em] text-moss">
            {wedding.date.timeSpoken}
            <span className="px-2 text-gold">·</span>
            {wedding.venue.city}
          </span>
        </motion.p>
        <a
          href="#story"
          className="group mb-1 flex flex-col items-center gap-3 text-[0.62rem] uppercase tracking-[0.3em] text-moss transition-colors hover:text-emerald"
        >
          <span>Scroll</span>
          <span className="relative h-12 w-px overflow-hidden bg-gold/35" aria-hidden="true">
            <span className="scroll-gleam absolute inset-x-0 top-0 h-1/2 bg-emerald" />
          </span>
          <span className="sr-only">to our story</span>
        </a>
      </div>

      <div className="relative z-10 order-2 px-5 py-2 lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:px-0 lg:py-24 lg:pr-6">
        <motion.div
          className="flex h-full flex-col"
          style={reduce ? undefined : { y: portraitY }}
          {...riseMotion(rise, 0.12, 18)}
        >
          <ImagePlaceholder
            id="hero"
            ratio="hero"
            treatment="framed"
            priority
            sizes="(min-width: 1024px) 42vw, 92vw"
            className="min-h-[220px] flex-1 lg:min-h-[480px]"
            frameClassName="h-[34vh] min-h-[220px] sm:h-[38vh] lg:h-[calc(100%-0.75rem)]"
          />
          <p className="mt-3 hidden text-[0.62rem] uppercase tracking-[0.28em] text-moss lg:block">
            {wedding.celebration}
            <span className="px-2 text-gold">·</span>
            {wedding.hashtag}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function riseMotion(rise: boolean, delay: number, distance: number) {
  return {
    initial: false as const,
    animate: rise ? { opacity: [0, 1], y: [distance, 0] } : { opacity: 1, y: 0 },
    transition: { duration: rise ? 0.9 : 0, delay: rise ? delay : 0, ease },
  };
}

function NameLine({
  children,
  rise,
  delay,
  className = "block font-display text-[clamp(3.15rem,11.2vw,7.75rem)] leading-[0.82] tracking-[-0.04em]",
}: {
  children: string;
  rise: boolean;
  delay: number;
  className?: string;
}) {
  return (
    <motion.span className={className} {...riseMotion(rise, delay, 18)}>
      {children}
    </motion.span>
  );
}

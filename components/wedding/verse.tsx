"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Eyebrow, GeometricField } from "@/components/wedding/ornament";
import { Reveal } from "@/components/wedding/reveal";
import { wedding } from "@/lib/wedding";

const ease = [0.22, 1, 0.36, 1] as const;

export function Verse() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const patternY = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  return (
    <section
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative overflow-hidden bg-forest py-28 text-ivory sm:py-36 lg:py-44"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-8 inset-x-0"
        style={reduce ? undefined : { y: patternY }}
      >
        <GeometricField className="text-gold/30" />
      </motion.div>

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <Eyebrow light>From the Qur’an</Eyebrow>
        </Reveal>
        <Reveal delay={0.08}>
          <p
            lang="ar"
            dir="rtl"
            className="mx-auto mt-12 max-w-3xl font-arabic text-[clamp(1.45rem,4.5vw,2.85rem)] leading-[2.05] text-ivory"
          >
            {wedding.verse.arabic}
          </p>
        </Reveal>
        <motion.span
          className="mx-auto mt-12 block h-px w-16 origin-center bg-gold"
          aria-hidden="true"
          initial={reduce ? false : { scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 0.12, ease }}
        />
        <Reveal delay={0.14}>
          <p className="mx-auto mt-10 max-w-2xl font-display text-[clamp(1.45rem,2.5vw,2.15rem)] italic leading-relaxed text-ivory/90">
            {wedding.verse.english}
          </p>
          <p className="mt-8 text-[0.68rem] uppercase tracking-[0.32em] text-gold">
            {wedding.verse.surah}
            <span className="px-3">·</span>
            {wedding.verse.ayah}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
